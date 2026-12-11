<?php
use App\Http\Controllers\{FacilityController, InspectionController, ComplaintController};
use Illuminate\Support\Facades\Route;
// Request -> Route -> Controller -> Model -> Database -> JSON Response
Route::apiResource('facilities', FacilityController::class);
Route::apiResource('inspections', InspectionController::class);
Route::apiResource('complaints', ComplaintController::class);
