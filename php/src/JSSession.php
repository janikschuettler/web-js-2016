<?php

/*
 * Copyright (c) 2016 Janik S
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */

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
