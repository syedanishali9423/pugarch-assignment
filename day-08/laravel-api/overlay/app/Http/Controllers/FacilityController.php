<?php
namespace App\Http\Controllers;
use App\Models\Facility;
use Illuminate\Http\Request;

class FacilityController extends Controller {
    private function rules(bool $partial = false): array {
        $r = ['name' => 'required|string|max:120', 'location' => 'required|string|max:120', 'hygiene_score' => 'sometimes|integer|min:0|max:100'];
        return $partial ? array_map(fn ($v) => str_replace('required', 'sometimes', $v), $r) : $r;
    }
    public function index() { return Facility::withCount('complaints')->latest()->get(); }
    public function store(Request $req) { return response()->json(Facility::create($req->validate($this->rules())), 201); }
    public function show(Facility $facility) { return $facility->load(['inspections', 'complaints']); }
    public function update(Request $req, Facility $facility) { $facility->update($req->validate($this->rules(true))); return $facility; }
    public function destroy(Facility $facility) { $facility->delete(); return response()->noContent(); }
}
