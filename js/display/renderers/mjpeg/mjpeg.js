var img = document.getElementById("image");
var canvas = document.getElementById("canvas");
var urlCreator = window.URL || window.webkitURL;
img.style.display = "block";
canvas.style.display = "none";

var currentImageUrl = null;
var pendingImageUrl = null;
var frameSerial = 0;

function revokeImageUrl(url) {
    if (url) {
        urlCreator.revokeObjectURL(url);
    }
}

function drawDisplayFrame(blob) {
    const serial = ++frameSerial;
    const imageUrl = urlCreator.createObjectURL(blob);

    // Only one pending load is useful; older frames are stale by arrival time.
    revokeImageUrl(pendingImageUrl);
    pendingImageUrl = imageUrl;

    img.onload = function () {
        if (serial !== frameSerial) {
            revokeImageUrl(imageUrl);
            return;
        }

        const previousImageUrl = currentImageUrl;
        currentImageUrl = imageUrl;
        pendingImageUrl = null;
        // Keep the current image visible until its replacement has loaded.
        revokeImageUrl(previousImageUrl);
    };

    img.onerror = function () {
        if (serial === frameSerial) {
            pendingImageUrl = null;
        }
        revokeImageUrl(imageUrl);
    };

    img.src = imageUrl;
}
