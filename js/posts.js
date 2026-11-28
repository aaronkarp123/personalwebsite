/**
 * ==========================================================================
 * SOPHIA KARP BLOG POST DATA
 * Simply add or edit blog entries in this array!
 * ==========================================================================
 */

const BLOG_POSTS = [
    /*{
        id: 3,
        title: "✨ Welcome to Sophia Karp's Y2K Cyber Zone!",
        date: "2026-03-30"
        tags: ["site-update", "y2k", "sky", "portfolio"],
        content: `
            <p>Welcome to my updated space! The site now features a dynamic sky background that randomly picks a sunrise 🌅 or sunset 🌆 every time you load the page!</p>
            <p>Also, all my Art & Music portfolio projects are driven by a dynamic <code>js/portfolio.js</code> data file, complete with expandable Scores, Documentation, Images, and Audio/Video players!</p>
        `
    },
    {
        id: 2,
        title: "🎵 New Ocean Synth Track & Score PDF Released",
        date: "2026-02-14",
        tags: ["music", "soundcloud", "synth", "scores"],
        content: `
            <p>Just uploaded my new ambient synth track <em>"Aqua Dreamscape"</em> along with the full graphic score PDF! Stream it and view the score inside the <a href="#art-music" onclick="switchTab('art-music')">Art & Music section</a>.</p>
        `
    },
    {
        id: 1,
        title: "📄 Paper Accepted at Digital Culture Conference!",
        date: "2026-01-10",
        tags: ["publications", "research", "pdf"],
        content: `
            <p>Excited to share that my research paper on digital retro aesthetics has been officially published!</p>
            <p>You can read or download the PDF version over in the <a href="#publications" onclick="switchTab('publications')">Publications section</a>.</p>
        `
    }*/
    {
        id: 3,
        slug: "sleep-habits",
        title: "Sophia's Tips for Sure Slumbers",
        date: "2026-11-28",
        tags: [],
        content: `
            <p>I was talking with a friend recently about having difficulty falling asleep, and that got me thinking about my bedtime routines.</p><br>
            <p>I think I started this sleep playlist back in 2019-ish, first on Spotify and now on Apple Music. It hasn't changed much, and at this point I'm not sure if the songs are
            actually relaxing or I've just listened to them while getting ready for bed so many times that my brain associates them with sleeping.</p>
            <p></p><br>
            <a href="https://music.apple.com/us/playlist/bedtime/pl.u-76oNkyeINDKN3r" target="_blank">bedtime playlist</a>
            <iframe allow="autoplay *; encrypted-media *;" frameborder="0" height="450" style="width:100%;max-width:800px;overflow:hidden;background:transparent;" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation" src="https://embed.music.apple.com/us/playlist/bedtime/pl.u-76oNkyeINDKN3r"></iframe>
            <p><br>When I'm having particular trouble sleeping, or I'm taking a nap, I always put on an episode of <a href="https://www.themcelroy.family/podcasts/emptybowl/" target="_blank">
            The Empty Bowl</a>. The two co-hosts discuss the latest news in the world of breakfast cereal, rate some cereals, and do some fan mail. It's calming and easy to tune back
            in to whenever you find your thoughts are racing or anxious.</p><br>
            <p>I had a period in 2020-2021 when I was meditating regularly, and I started to really enjoy body scans to help me relax in bed. I would do a slow body scan from the
            top of my head down to my toes, then I would switch to imagining my body as a giant factory. In the Sophia Factory I still have my muscles and tendons and bones, but there's a 
            lot of empty space between those and my skin, and that empty space has a complex interlacing web of catwalks on it. As I slowly move my way back up my body, tiny factory workers
            in hard hats and safety vests check their clipboards and consult with each other. If everything looks up to snuff, they flip a switch and turn out the lights in that
            small section of my body. Then they walk up the catwalks to the next section to perform their checks and turn off the lights, and that continues up my body until the
            lights for the top of my forehead shut off and the little workers turn in for the night.</p><br>
            <p>This week I am sleeping in the home I grew up in, though I'm in the guest bedroom so it's not a full childhood regression. It has thick full curtains and soft pillows
            so I haven't needed to methodically close the Sophia Factory in a few days. But it's reassuring to know that I've always got my little guys in there ready to perform their
            safety checks and operational procedures, and also it's nice to think about them geting a holiday break as well. No doubt the result of a hard-fought contract battle with
            Sophia Factory management, as I have on good authority the factory was recently acquired by private equity :(</p>
        `
    },
    {
        id: 2,
        slug: "welcome-post-2",
        title: "Welcome to my website!",
        date: "2026-11-17",
        tags: [],
        content: `
            <p>Hello and welcome to my new website! I finally got around to putting a new face on the things I've had around for a while. I think I last updated 
            my website in 2019, so this is long overdue. 
            I'm also hoping this is a kick in my butt to start putting new things out there. Despite what my "Art & Music" section says, I *have* made things since 
            2022, I've just been very bad at putting them online. I endeavor to do better 🙏</p><br>
            <p>I also want to try keeping up with writing posts on this blog. I don't think I've had a blog since AP English Lit my senior year of high school.
            I'm hoping to not recreate that experience 1:1, but if I end up reviewing The Road again you can't blame me, it's just muscle memory.</p><br>
            <p>Also if you want to get email updates when I write new blog posts you can sign up using the very legit form box at the top of this page. I promise
            I won't use your emails for anything nefarious <3</p>
        `
    }
];

if (typeof module !== "undefined") {
    module.exports = BLOG_POSTS;
}