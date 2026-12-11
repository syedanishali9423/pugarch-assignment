<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Inspection extends Model {
    protected $fillable = ['facility_id', 'score', 'notes', 'inspected_on'];
    public function facility() { return $this->belongsTo(Facility::class); }
}
