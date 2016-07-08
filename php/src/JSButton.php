<?php

class JSButton extends JSHTMLElement {

    public function __construct($text = "", $look = "default") {

        parent::__construct("button", $text);

        $this -> setAttribute("class", "btn btn-" . $look);
    }
}

?>
