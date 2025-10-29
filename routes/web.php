<?php

use App\Http\Controllers\SensorMonitorController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Http;

Route::get('/', function () {
    return view('index');
});
Route::get('/pihak-terkait', function () {
    return view('pihak-terkait');
});
Route::get('/monitor-sensor', [SensorMonitorController::class, 'monitor']);


Route::get('/reverse-geocode', function (Illuminate\Http\Request $req) {
    $lat = $req->query('lat');
    $lon = $req->query('lon');
    $res = Http::withHeaders([
        'User-Agent' => 'SmartFloodMap/1.0'
    ])->get("https://nominatim.openstreetmap.org/reverse", [
        'lat' => $lat,
        'lon' => $lon,
        'format' => 'json',
        'zoom' => 16,
        'addressdetails' => 1
    ]);
    return $res->json();
});
