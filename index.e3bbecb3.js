var e=document.getElementById("thumbs"),t=document.getElementById("largeImg");e.addEventListener("click",function(e){e.preventDefault();var a=e.target,n="IMG"===a.tagName?a.closest("a"):a;n&&n.href&&(t.src=n.href,t.alt=n.title)});
//# sourceMappingURL=index.e3bbecb3.js.map
