<?php

$username = isset($_GET['user']) ? $_GET['user'] : '';
if (!$username) {
    die(json_encode([
        "status"  => false,
        "message" => "Thiếu tham số ?user="
    ]));
}

/**
 * BƯỚC 1 — Lấy userId từ username
 */
$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://tiktok-api23.p.rapidapi.com/api/user/info?uniqueId=" . urlencode($username),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "x-rapidapi-host: tiktok-api23.p.rapidapi.com",
        "x-rapidapi-key: de691c2ac8msh9e3c84515948aafp114defjsnd4b69b42f8fd"
    ],
]);

$userInfo = curl_exec($curl);
$err = curl_error($curl);
curl_close($curl);

if ($err) {
    die(json_encode(["status" => false, "error" => $err]));
}

$data = json_decode($userInfo, true);

if (!isset($data["data"]["user"]["id"])) {
    die(json_encode([
        "status"  => false,
        "message" => "Không tìm thấy user hoặc username sai"
    ]));
}

$userId = $data["data"]["user"]["id"];

/**
 * BƯỚC 2 — Lấy thông tin bằng userId
 */
$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://tiktok-api23.p.rapidapi.com/api/user/info-by-id?userId=" . $userId,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        "x-rapidapi-host: tiktok-api23.p.rapidapi.com",
        "x-rapidapi-key: de691c2ac8msh9e3c84515948aafp114defjsnd4b69b42f8fd"
    ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);
curl_close($curl);

if ($err) {
    echo json_encode(["status" => false, "error" => $err]);
} else {
    echo $response; // Xuất JSON TikTok
}
