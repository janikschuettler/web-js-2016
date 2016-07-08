<?php

include_once "JSHTMLElement.php";

class JSTable extends JSHTMLElement {

    var $headerRowVector    = [];
    var $bodyRowVector      = [];

    private $tableHead;
    private $tableBody;
    
    public function __construct() {

        parent::__construct("table");

        $this -> setAttribute("class", "table table-responsive");// table-hover");

        $this -> tableHead      = new JSHTMLElement("thead");
        $this -> tableBody      = new JSHTMLElement("tbody");

        $this -> addChildNode($this -> tableHead);
        $this -> addChildNode($this -> tableBody);
    }

    public function addHeaderRow($row) {
        array_push($this -> headerRowVector, $row);
        $this -> tableHead -> addChildNode($row);
    }

    public function addRow($row) {
        array_push($this -> bodyRowVector, $row);
        $this -> tableBody -> addChildNode($row);
    }

    public function removeColumnAtIndex() {

    }

    public function HTMLConvetionWillBeRequested() {

        /*foreach ($this -> headerRowVector as $row) {    
            $this -> tableHead -> children .= $row -> toHTML();
        }

        foreach ($this -> bodyRowVector as $row) {    
            $this -> tableBody -> children .= $row -> toHTML();
        }*/

        /*$this -> children  = "";
        $this -> children .= $this -> tableHead -> children;
        $this -> children .= $this -> tableBody -> children;*/
    }

}

class JSRow extends JSHTMLElement {

    var $cellVector = [];
    
    public function __construct() {

        parent::__construct("tr");
    }

    public function addCell($cell) {
        $this -> addChildNode($cell);
        // array_push($this -> cellVector, $cell);
    }

    protected function HTMLConvetionWillBeRequested() {

        /*foreach ($this -> cellVector as $cell) {    
            $this -> children .= $cell -> toHTML();
        }*/
    }
}

class JSCell extends JSHTMLElement {
    
    public function __construct($cellContent = "") {

        parent::__construct("td", $cellContent);

        // $this -> addChildNode($cellContent);
    }
}

class JSHeaderCell extends JSHTMLElement {
    
    public function __construct($cellContent = "") {

        parent::__construct("th", $cellContent);

        // $this -> addChildNode($cellContent);
    }
}

?>
