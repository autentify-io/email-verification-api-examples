<?php
// Verify one email address. Usage: php verify.php jane@acme.com (PHP 8+, curl extension)
$email = $argv[1] ?? 'jane@acme.com';

$ch = curl_init('https://gateway.autentify.io/v1/verify');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . getenv('AUTENTIFY_API_KEY'),
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode(['email' => $email]),
]);
$body = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($code !== 200) {
    fwrite(STDERR, "HTTP $code\n");
    exit(1);
}
$result = json_decode($body, true);
printf("%s: %s (%s), score %s\n", $result['email'], $result['state'], $result['reason'] ?? '-', $result['score'] ?? '-');
