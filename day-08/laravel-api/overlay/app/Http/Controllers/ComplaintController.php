<?php
namespace App\Http\Controllers;
use App\Models\Complaint;
use Illuminate\Http\Request;

class ComplaintController extends Controller {
    private function rules(bool $partial = false): array {
        $r = ['facility_id' => 'required|exists:facilities,id', 'description' => 'required|string', 'status' => 'sometimes|in:open,resolved'];
        return $partial ? array_map(fn ($v) => str_replace('required', 'sometimes', $v), $r) : $r;
    }
    public function index() { return Complaint::latest()->get(); }
    public function store(Request $req) { return response()->json(Complaint::create($req->validate($this->rules())), 201); }
    public function show(Complaint $complaint) { return $complaint->load('facility'); }
    public function update(Request $req, Complaint $complaint) { $complaint->update($req->validate($this->rules(true))); return $complaint; }
    public function destroy(Complaint $complaint) { $complaint->delete(); return response()->noContent(); }
}
