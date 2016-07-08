<?php

class JSError extends Exception {

    public $message;
    public $code;
    public $context;

    public function __construct($message = "", $code = 0, $context = []) {

        parent::__construct($message, $code);

        $this -> message = $message;
        $this -> code = $code;
        $this -> context = $context;
    }
}

?>
