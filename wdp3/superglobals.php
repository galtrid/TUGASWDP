<?php

    $name = $_POST["name"] ?? "";
    $email = $_POST["email"] ?? "";

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Superglobals</title>
</head>
<body>
    <form method="POST">
        <label for="name">Name</label>
        <input type="text" name="name" id="name" placeholder="Enter your name">
        <br>
        <label for="email">Email</label>
        <input type="text" name="email" id="email" placeholder="Enter your email">
        <br>
        <button type="submit" name="submit">Submit</button>
    </form>

    <form method="GET">
        <label for="city">City</label>
        <input type="text" name="city" id="city" placeholder="Enter your city">
        <br>
        <button type="submit" name="search">Search</button>
    </form>

<?php

    if ($_SERVER["REQUEST_METHOD"] == "POST") {
        echo "Name: " . htmlspecialchars($name) . "<br>";
        echo "Email: " . htmlspecialchars($email) . "<br>";
        echo "Name from REQUEST: " . htmlspecialchars($_REQUEST["name"]) . "<br>";
    }

    if ($_SERVER["REQUEST_METHOD"] == "GET" && isset($_GET["city"])) {
        echo "City: " . htmlspecialchars($_GET["city"]) . "<br>";
        echo "City from REQUEST: " . htmlspecialchars($_REQUEST["city"]) . "<br>";
    }

?>
</body>
</html>
