<!--
 Copyright (c) 2016 Janik S

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
-->

<style scoped>
.JSTabViewContent {
    padding-top: 50px;
    box-sizing: border-box;
}
.JSTabView,
.JSTabViewContent {
    height: 100%;
}
</style>
<div class="JSTabView">
    <nav class="navbar navbar-default navbar-fixed-top">
        <div class="container">
            <div class="navbar-header">
                <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#navbar">
                  <span class="icon-bar"></span>
                  <span class="icon-bar"></span>
                  <span class="icon-bar"></span>
                </button>
                <a js="navigationTitle" href="" class="navbar-brand cursor-default"></a>
            </div>
            <div><div id="navbar" js="navbar" class="navbar-collapse collapse">
                <ul js="navigationItemsLeft" class="nav navbar-nav"></ul>
                <ul js="navigationItemsRight" class="nav navbar-nav navbar-right"></ul>
            </div></div>
        </div>
    </nav>
    <div js="viewContent" class="JSTabViewContent"></div>
</div>
