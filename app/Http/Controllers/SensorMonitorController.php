<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Http;

class SensorMonitorController extends Controller
{
    public function monitor()
    {
        $filePath = public_path('data/dataSensor.json');

        if (!file_exists($filePath)) {
            return response()->json(['error' => 'File dataSensor.json tidak ditemukan.'], 404);
        }

        $json = file_get_contents($filePath);
        $data = json_decode($json, true);

        if (empty($data) || !is_array($data)) {
            return response()->json(['error' => 'Format data tidak valid.'], 400);
        }

        // Langsung gunakan data array
        $dataSensor = $data;
        // dd($dataSensor);

        if (empty($dataSensor)) {
            return response()->json(['error' => 'Data sensor kosong.'], 400);
        }
        
        $latest = end($dataSensor);
        if (!$latest) {
            return response()->json(['error' => 'Data sensor kosong.'], 400);
        }

        // Pastikan konversi ke integer
        $ketinggian = (int) ($latest['ketinggian_air'] ?? 0);
        $curah = (int) ($latest['curah_hujan'] ?? 0);

        // Hitung status
        $statusAir = match (true) {
            $ketinggian <= 720 => 'Aman',
            $ketinggian > 720 && $ketinggian <= 810 => 'Siaga 1',
            $ketinggian > 810 && $ketinggian <= 950 => 'Siaga 2',
            default => 'Darurat'
        };

        $statusCurah = match (true) {
            $curah <= 50 => 'Aman',
            $curah <= 100 => 'Siaga 1',
            default => 'Darurat'
        };

        // Kirim ke webhook jika siaga atau darurat
        if ($statusAir !== 'Aman' || $statusCurah !== 'Aman') {
            // Kirim webhook langsung tanpa cek status aman/darurat
            $response = Http::post('http://n8n.arjunagroup.org/webhook-test/Tim-arjuna', [
                'Sensor'   => $latest['id_sensor'] ?? 'N/A',
                'Lokasi'    => 'Samarinda',
                'Jenis'        => 'Banjir',
                'Ketinggian Air' => $latest['ketinggian_air'] ?? 'N/A',
                'Curah Hujan' => $latest['curah_hujan'] ?? 'N/A',
                'Kecepatan Aliran'        => $latest['kecepatan_aliran'] ?? 'N/A',
                'Waktu'   => $latest['timestamp'] ?? now()->toIso8601String(),
                'Latitude'         => $latest['koordinat_lat'] ?? 'N/A',
                'Longitude'         => $latest['koordinat_lon'] ?? 'N/A',
                // 'detail'      => "Sensor {$latest['id_sensor']} mendeteksi kelembapan {$latest['kelembapan_tanah']}% dan kemiringan {$latest['kemiringan']}Â°"
            ]);

            return response()->json([
                'message' => 'Webhook dikirim',
                'webhook_response' => $response->body()
            ]);
        }

        return response()->json([
            'message' => 'Status normal, webhook tidak dikirim',
            'status_air' => $statusAir,
            'status_curah' => $statusCurah
        ]);
    }
}