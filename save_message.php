<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = htmlspecialchars($_POST["sender"]);
  $message = htmlspecialchars($_POST["message"]);
  $entry = "[" . date("Y-m-d H:i:s") . "] $name: $message\n";
  file_put_contents("messages.txt", $entry, FILE_APPEND);
}
?>
