<?php

function jslog($text) {

    if (is_string($text) || is_numeric($text))
        echo "<pre>" . $text . "</pre>";

    else {
        echo "<pre>";
        var_dump($text);
        echo "</pre>";
    }
}

?>
