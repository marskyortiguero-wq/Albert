<?php
// Database connection
$conn = new mysqli("localhost", "root", "", "university_calendar");

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Kunin ang IP at browser info
$ip = $_SERVER['REMOTE_ADDR'];
$userAgent = $_SERVER['HTTP_USER_AGENT'];

// Kung may login system, kunin ang username
session_start();
$username = isset($_SESSION['username']) ? $_SESSION['username'] : null;

// I-save sa database
$stmt = $conn->prepare("INSERT INTO calendar_logs (username, ip_address, user_agent, access_time) VALUES (?, ?, ?, NOW())");
$stmt->bind_param("sss", $username, $ip, $userAgent);
$stmt->execute();
$stmt->close();
$conn->close();
?>
