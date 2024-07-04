var Progress = (function () {
    function Progress(percent, bps, totalTime, remaining) {
        this.percent = percent;
        this.bps = bps;
        this.totalTime = totalTime;
        this.remaining = remaining;
    }

    Object.defineProperty(Progress.prototype, "message", {
        get: function () {
            return this.remaining > 0 ? `${this.percent}% ~ ${this.toHumanPackageSize(this.bps)}/s, ${this.toHumanTime(this.remaining)} remaining`
                : `Uploaded ${this.percent}% ~ ${this.toHumanPackageSize(this.bps)}/s`;
        },
        enumerable: true,
        configurable: true
    });

    Progress.prototype.toHumanPackageSize = function (bytes, si) {
        if (si === void 0) { si = true; }
        var thresh = si ? 1000 : 1024;
        if (Math.abs(bytes) < thresh) {
            return bytes + ' B';
        }
        var units = si
            ? ['kB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
            : ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
        var u = -1;
        do {
            bytes /= thresh;
            ++u;
        } while (Math.abs(bytes) >= thresh && u < units.length - 1);
        return bytes.toFixed(1) + ' ' + units[u];
    }

    Progress.prototype.toHumanTime = function (ms) {
        var seconds = Math.floor(ms / 1000);
        var minutes = Math.floor(seconds / 60);
        var hours = Math.floor(minutes / 60);
        var days = Math.floor(hours / 24);
        return days > 0 ? days + " days " + hours % 24 + " hours " + minutes % 60 + " minutes " + seconds % 60 + " seconds"
            : hours > 0 ? hours + " hours " + minutes % 60 + " minutes " + seconds % 60 + " seconds"
                : minutes > 0 ? minutes + " minutes " + seconds % 60 + " seconds"
                    : seconds + " seconds";
    }

    return Progress;
}());

export default Progress;