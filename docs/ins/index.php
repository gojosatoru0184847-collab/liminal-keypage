<?php

$username = isset($_GET['user']) ? $_GET['user'] : '';
if (!$username) {
    die(json_encode([
        "status"  => false,
        "message" => "Missing ?user= parameter"
    ]));
}

$curl = curl_init();
curl_setopt_array($curl, [
    CURLOPT_URL => "https://instagram-scraper-stable-api.p.rapidapi.com/ig_get_fb_profile_v3.php",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_ENCODING => "",
    CURLOPT_MAXREDIRS => 10,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
    CURLOPT_CUSTOMREQUEST => "POST",
    CURLOPT_POSTFIELDS => "username_or_url=$username",
    CURLOPT_HTTPHEADER => [
        "Content-Type: application/x-www-form-urlencoded",
        "x-rapidapi-host: instagram-scraper-stable-api.p.rapidapi.com",
        "x-rapidapi-key: de691c2ac8msh9e3c84515948aafp114defjsnd4b69b42f8fd"
    ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);
curl_close($curl);

if ($err) {
    echo json_encode(["status" => false, "error" => $err]);
} else {
    echo $response;
}
