<?php

session_start();

class JSSession {

    private $sessionConstants = [
        "id"                => "JSSession.identifier",
        "isActive"          => "JSSession.active",
        "context"           => "JSSession.context",
        "lastActiveTime"    => "JSSession.lastActiveTime",
    ];

    public function __construct() {

    }

    public function isActive() {

        return isset($_SESSION[$this -> sessionConstants["isActive"]]) && $_SESSION[$this -> sessionConstants["isActive"]] === true;
    }

    public function getContext() {

        return $_SESSION[$this -> sessionConstants["context"]];
    }

    public function setContext($newValue) {

        $_SESSION[$this -> sessionConstants["context"]] = $newValue;
    }

    public function startSession($withContext = []) {

        $_SESSION[$this -> sessionConstants["isActive"]]           = true;
        $_SESSION[$this -> sessionConstants["context"]]            = $withContext;
        $_SESSION[$this -> sessionConstants["lastActiveTime"]]     = $this -> millitime();
    }

    public function endSession() {

        session_unset();
    }

    private function millitime() {

        return round(microtime(true) * 1000);
    }
}

?>
