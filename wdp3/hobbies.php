<?php

    $hobbies = ["Gaming", "Reading", "Coding"];

    $person = [
        "name" => "test",
        "age" => 10,
        "hobby" => "Gaming"
    ];

    echo "<pre>";
    var_dump($hobbies);
    var_dump($person);
    echo "</pre>";

    echo $person["name"] . "<br>";

    var_dump($person);

    foreach ($person as $key => $value) {
        echo $key . ": " . $value . "<br>";
    }

    $people = [
        ["name" => "Aaron", "age" => 18],
        ["name" => "Budi", "age" => 15],
        ["name" => "Citra", "age" => 17]
    ];

    echo $people[0]["name"] . "<br>";

    foreach ($people as $p) {
        $status = $p["age"] >= 17;

        if ($status) {
            echo $p["name"] . " is allowed<br>";
        } else {
            echo $p["name"] . " is too young<br>";
        }
    }

    for ($i = 0; $i < 5; $i++) {
        echo $i . "<br>";
    }

    $errors = [];
    $username = "";
    $age = 15;

    if ($username == "") {
        $errors["username"] = "Username must be filled";
    }
    if ($age < 17) {
        $errors["age"] = "Age must be 17 or more";
    }

    foreach ($errors as $field => $msg) {
        echo "$field: $msg<br>";
    }

    $usernameError = $errors["username"] ?? "";
    $ageError = $errors["age"] ?? "";

    echo $usernameError . "<br>";
    echo $ageError . "<br>";

    echo "<hr>";
    echo "<h2>Errors with 2 for loops</h2>";

    $errorList = [
        ["username" => "Username must be filled"],
        ["age" => "Age must be 17 or more"]
    ];

    for ($i = 0; $i < count($errorList); $i++) {
        $keys = array_keys($errorList[$i]);

        for ($j = 0; $j < count($keys); $j++) {
            $key = $keys[$j];
            echo $key . ": " . $errorList[$i][$key] . "<br>";
        }
    }

    echo "<hr>";
    echo "<h2>Email validation</h2>";

    $email = "test@gmail";

    if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Email is valid<br>";
    } else {
        echo "Email is not valid<br>";
    }

    echo "<hr>";
    echo "<h2>Superglobals</h2>";

    echo "Method: " . $_SERVER["REQUEST_METHOD"] . "<br>";
    echo "File: " . $_SERVER["PHP_SELF"] . "<br>";

    $city = $_GET["city"] ?? "empty";
    echo "GET city: " . htmlspecialchars($city) . "<br>";

    $food = $_POST["food"] ?? "empty";
    echo "POST food: " . htmlspecialchars($food) . "<br>";

?>

<form method="POST">
    <input type="text" name="food">
    <button>Send</button>
</form>
