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

class JSHTMLElement {

    public $nodeName         = "";
    public $nodeAttributes   = [];
    public $children         = [];
    public $isContentLess    = false;
    
    public function __construct($nodeName = "div", $children = false) {
        
        $this -> nodeName       = $nodeName;

        if ($children)
            $this -> addChildNode($children);
    }

    protected function HTMLConvetionWillBeRequested() {}
    protected function HTMLConvetionWasRequested($parentConvertion) {return $parentConvertion;}

    public function setAttribute($attribute, $value = null) {

        $this -> nodeAttributes[$attribute] = $value;
    }

    public function setTextContent($text) {
        $this -> children[0] = new JSHTMLTextNode($text);
    }

    public function addChildNode($child, $clearChildren = false) {

        if ($clearChildren)
            $this -> children = [];

        if (is_string($child)) {
            // jslog("adding child node as string '". $child . "'");
            $child = new JSHTMLTextNode($child);
            array_push($this -> children, $child);
        }

        else if ($child instanceof JSHTMLElement || $child instanceof JSHTMLTextNode) {
            array_push($this -> children, $child);
        }

       /* else
            jslog($child);*/
    }

    public function toHTML() {

        $this -> HTMLConvetionWillBeRequested();

        $elementAttibutes = "";

        foreach ($this -> nodeAttributes as $key => $value) {
            
            if ($value !== null)
                $elementAttibutes .= " " . $key . "=\"" . $value . "\"";

            else
                $elementAttibutes .= " " . $key;
        }
        

        $htmlElement  = "<" . $this -> nodeName . $elementAttibutes;

        if (!$this -> isContentLess) {

            $htmlElement  .= ">";

            foreach ($this -> children as $child) {

                $childHTML = $child -> toHTML();

                if (is_string($childHTML)) {
                    $htmlElement .= $childHTML;
                }
                else {
                    jslog($child);
                }
            }
        }

        if ($this -> isContentLess) {
            $htmlElement .= " />";
        }
        else {
            $htmlElement .= "</" . $this -> nodeName . ">";
        }

        return $this -> HTMLConvetionWasRequested($htmlElement);
    }
}

class JSHTMLTextNode {

    protected $text = "";
    
    public function __construct($text = "div") {
        
        if (is_string($text))
            $this -> text       = $text;

        else
            throw new Exception("Cannot set HTMLTextNode content to type '" . gettype($text) . "'", 1);
            
    }

    public function toHTML() {
        return $this -> text;
    }
}

?>
