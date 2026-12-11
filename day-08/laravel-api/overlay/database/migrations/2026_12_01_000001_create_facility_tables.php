<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('facilities', function (Blueprint $t) {
            $t->id(); $t->string('name'); $t->string('location'); $t->unsignedInteger('hygiene_score')->default(0); $t->timestamps();
        });
        Schema::create('inspections', function (Blueprint $t) {
            $t->id(); $t->foreignId('facility_id')->constrained()->cascadeOnDelete();
            $t->unsignedInteger('score'); $t->text('notes')->nullable(); $t->date('inspected_on'); $t->timestamps();
        });
        Schema::create('complaints', function (Blueprint $t) {
            $t->id(); $t->foreignId('facility_id')->constrained()->cascadeOnDelete();
            $t->text('description'); $t->string('status')->default('open'); $t->timestamps();
        });
    }
    public function down(): void { Schema::dropIfExists('complaints'); Schema::dropIfExists('inspections'); Schema::dropIfExists('facilities'); }
};
