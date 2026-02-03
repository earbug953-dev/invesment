<?php
session_start();
require "db.php";

$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email = $_POST["email"];
    $password = $_POST["password"];

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = :email");
    $stmt->execute(["email" => $email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user["password"])) {
        $_SESSION["user_id"] = $user["id"];
        $_SESSION["username"] = $user["username"];

        header("Location: conoo.html"); // change if needed
        exit;
    } else {
        $error = "Invalid email or password";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sunhill - Sign In</title>
    <link rel="stylesheet" href="css/cono.css">
    <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.2.0/css/line.css">
</head>
<body>

<header>
    <div class="h-main-con container">
        <h1>sunhill</h1>
        <div class="h-p-con">
            <p>Don’t have a Sunhill account?</p>
            <a href="singup.php" class="h-btn">Create a new account</a>
        </div>
    </div>
</header>

<div class="containerr">
    <h1>Sign in</h1>

    <?php if ($error): ?>
        <p style="color:red; text-align:center;"><?php echo $error; ?></p>
    <?php endif; ?>

    <form method="POST" action="">
        <div class="inputwrapper">
            <input type="email" name="email" placeholder="Email address" required autofocus>
        </div>

        <div class="inputwrapper">
            <input type="password" name="password" placeholder="Password" required>
        </div>

        <button type="submit" class="btn">Continue</button>
    </form>

    <div class="separator"><span>OR</span></div>

    <button class="btnn google">
        <i class="uil uil-google"></i> Sign in with Google
    </button>
</div>

</body>
</html>
