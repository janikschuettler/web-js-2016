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
