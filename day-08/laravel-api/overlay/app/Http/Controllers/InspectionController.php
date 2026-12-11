<?php
namespace App\Http\Controllers;
use App\Models\Inspection;
use Illuminate\Http\Request;

class InspectionController extends Controller {
    private function rules(bool $partial = false): array {
        $r = ['facility_id' => 'required|exists:facilities,id', 'score' => 'required|integer|min:0|max:100', 'notes' => 'nullable|string', 'inspected_on' => 'required|date'];
        return $partial ? array_map(fn ($v) => str_replace('required', 'sometimes', $v), $r) : $r;
    }
    public function index() { return Inspection::latest()->get(); }
    public function store(Request $req) { return response()->json(Inspection::create($req->validate($this->rules())), 201); }
    public function show(Inspection $inspection) { return $inspection->load('facility'); }
    public function update(Request $req, Inspection $inspection) { $inspection->update($req->validate($this->rules(true))); return $inspection; }
    public function destroy(Inspection $inspection) { $inspection->delete(); return response()->noContent(); }
}
