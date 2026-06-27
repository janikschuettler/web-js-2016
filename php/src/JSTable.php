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
