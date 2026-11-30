/* =========================================
   VIDEO COMING SOON
   Shows a friendly card instead of a broken
   player when a video file has not been
   uploaded to assets/videos/ yet. Once the
   file exists, the normal player is kept.
========================================= */

(() => {

    const phoneLink = "tel:+918555989558";

    const whatsappLink =
        "https://wa.me/918555989558?text=" +
        encodeURIComponent(
            "Hello, I would like an explanation about life insurance."
        );

    function createLink(href, className, text, newTab) {

        const link = document.createElement("a");

        link.href = href;
        link.className = className;
        link.textContent = text;

        if (newTab) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        return link;
    }

    function showComingSoon(video) {

        const card = document.createElement("div");

        card.className = "video-coming-soon";
        card.setAttribute("role", "note");

        const icon = document.createElement("span");
        icon.className = "video-coming-soon-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "🎬";

        const title = document.createElement("strong");
        title.textContent = "Video coming soon";

        const telugu = document.createElement("p");
        telugu.textContent =
            "వీడియో త్వరలో అందుబాటులోకి వస్తుంది.";

        const help = document.createElement("p");
        help.textContent =
            "For an explanation now, call or WhatsApp me.";

        const actions = document.createElement("div");
        actions.className = "video-coming-soon-actions";

        actions.append(
            createLink(phoneLink, "vcs-call", "📞 Call Me", false),
            createLink(whatsappLink, "vcs-whatsapp", "💬 WhatsApp Me", true)
        );

        card.append(icon, title, telugu, help, actions);

        video.hidden = true;
        video.after(card);
    }

    document.querySelectorAll("video").forEach(video => {

        const source = video.querySelector("source");

        if (!source || !source.src) return;

        // A quick HEAD request checks the file exists without downloading it
        fetch(source.src, { method: "HEAD" })
            .then(response => {
                if (!response.ok) {
                    showComingSoon(video);
                }
            })
            .catch(() => {
                // Offline or opened as a local file: keep the normal player
            });

    });

})();
