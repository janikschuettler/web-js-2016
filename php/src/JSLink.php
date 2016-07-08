<?php

class JSLink extends JSHTMLElement {

    public function __construct($text = "", $href = "", $openInNewTab = false) {

        parent::__construct("a", $text);

        $this -> setHref($href);

        if ($openInNewTab)
            $this -> setAttribute("target", "_blank");
    }

    public function setHref($newValue) {

        $this -> setAttribute("href", $newValue);

    }
}

$a = new JSLink("hallo", "../");

?>
