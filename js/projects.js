/* =====================================================================
   PROJECT DATA — this is the ONLY file you touch to add a project
   =====================================================================

   HOW TO ADD A NEW PROJECT (3 steps):

   1. Drop your images/videos into /assets, named like:
        assets/myproject-photo1.jpg
        assets/myproject-demo.mp4

   2. Copy the TEMPLATE below, paste it at the TOP of the PROJECTS
      list (top = shows first in the grid), and fill in what you have.

   3. Commit (the git hook runs `node build.js`), or run it yourself.
      That bakes the project into plain html so the site also works
      without javascript, which is what ai models and crawlers need.

   The site automatically:
      - adds a card to the home page grid
      - creates its page at        <id>.html
      - builds the gallery/lightbox, features, specs, etc.
      - cross-links it anywhere its id appears in "related"

   RULES:
      - Only `id` and `title` are required. Delete any field you
        don't need — empty sections hide themselves.
      - `id` must be unique, lowercase, no spaces (it's the URL).
      - Gallery items can be a plain string OR {src, caption}.
        Videos (.mp4/.mov/.webm) are detected automatically.
      - To reference another project, just use its id in `related`.
      - Set `featured: true` on exactly ONE project for the big
        homepage card.
      - `thumbnail` is the cover photo shown on the home card (and the
        big featured card, if this is the featured one). Leave it off
        and the card shows a plain "in progress" placeholder instead —
        good for projects with no pics yet.
      - `thumbnailPosition` is optional — use it when the cover photo
        gets cropped in a way you don't like (the card/featured image
        is a fixed-aspect box, so a tall or off-center photo can get
        cut off). Same syntax as CSS object-position:
          "center"        → default, centers the photo
          "top"           → keeps the top of the photo visible
          "bottom"        → keeps the bottom visible
          "30% 70%"       → precise horizontal% vertical%
        Just nudge the numbers and refresh until it looks right.
      - Tags are plain grey pills by default. To make one stand out
        (like an "in progress" flag), use an object instead of a
        string: { label: "in progress", variant: "yellow" }.
        Variants: "yellow" (WIP), "green", "blue".

   ── TEMPLATE (copy from here) ──────────────────────────────────────

   {
       id: "myproject",
       title: "my project",
       tagline: "one-line description shown on cards.",
       tags: ["hardware", "firmware"],
       thumbnail: "assets/myproject-photo1.jpg",
       thumbnailPosition: "center",
       featured: false,
       overview: [
           "first paragraph about the project.",
           "second paragraph if you want one.",
       ],
       gallery: [
           "assets/myproject-photo1.jpg",
           { src: "assets/myproject-demo.mp4", caption: "demo run" },
       ],
       features: [
           "something it does",
           "something else it does",
       ],
       development: [
           { title: "v1 — prototype", text: "what happened here." },
           { title: "v2 — rebuild",   text: "what changed and why." },
       ],
       technical: [
           { label: "mcu",      value: "stm32f405" },
           { label: "firmware", value: "c++" },
       ],
       future: [
           "next thing you plan to add",
       ],
       links: [
           { label: "github", url: "https://github.com/..." },
       ],
       related: ["some-other-project-id"],
   },

   ── (copy to here) ─────────────────────────────────────────────────
===================================================================== */

const PROJECTS = [

    {
        id: "monkeyfms",
        title: "monkeyFMS",
        tagline: "a flight computer im designing for my rockets. rev 0.1 is ordered.",
        tags: ["rocketry", "pcb design", "esp32", { label: "in progress", variant: "yellow" }],
        thumbnail: "assets/monkeyfms-render.webp",
        overview: [
            "monkeyfms is my own flight computer. every rocket ive built so far has run on a dev board w breakout sensors wired onto a sled, which works, but its a lot of loose wire in something that gets shaken around pretty hard. this is me putting all of it on one board.",
            "its built around an esp32-s3 w an imu, a barometer and a magnetometer on the board. there are four fin servo outputs and two pyro channels, and everything external lands on screw terminals so i can rewire on the bench without soldering.",
            "rev 0.1 is ordered, 5 bare boards and a stencil plus parts for 3. im assembling them myself w paste and a hot plate. nothing has been powered on yet, so everything on this page is the design and not test results.",
        ],
        gallery: [
            { src: "assets/monkeyfms-render.webp", caption: "rev 0.1 render" },
            { src: "assets/monkeyfms-cad.webp",    caption: "board model in fusion" },
        ],
        features: [
            "esp32-s3 module w usb-c",
            "imu, barometer and magnetometer on one i2c bus",
            "4 fin servo outputs, 2 aux outputs and an esc output",
            "2 pyro channels on mosfets, fed through a separate arm switch",
            "gps and radio uart terminals",
            "servos run off their own 5v 3a buck, separate from the logic supply",
            "reverse polarity protection and a power switch terminal on the battery input",
            "buzzer, battery voltage sense and status leds for the rails and pyro channels",
        ],
        development: [
            { title: "rev 0.1 — design", text: "drew the schematic and layout in kicad, then pulled the board into fusion for the renders and to design a nosecone av bay around it." },
            { title: "ordering — stuff kept going out of stock", text: "the bmp280 i designed around turned out to be obsolete w no stock anywhere, so the barometer is now a dps368. same pinout, but it needs a different driver. the imu went from an icm-42688-p to an icm-42631, which leaves two pins i have to bridge to ground by hand during assembly. the servo buck got swapped for its sibling part too. i also caught that green leds wouldnt really light off a 3.3v rail and changed those to red before ordering." },
            { title: "cost", text: "the whole first order came out to about $130 for 5 bare boards, a stencil and parts for 3. one populated board is roughly $25 in parts, the rest is the stencil, shipping and tax." },
            { title: "things i havent checked yet", text: "two of the swaps arent fully verified. i havent compared the new barometers land pattern against my pads, and i dont know if the cheaper backup buzzer fits the footprint. ill find out when the boards show up." },
        ],
        technical: [
            { label: "mcu",          value: "esp32-s3-wroom-1 (8mb)" },
            { label: "imu",          value: "icm-42631" },
            { label: "barometer",    value: "dps368" },
            { label: "magnetometer", value: "mmc5983ma" },
            { label: "outputs",      value: "4 fin servos, 2 aux, 1 esc" },
            { label: "pyro",         value: "2 channels + arm switch" },
            { label: "comms",        value: "gps uart, radio uart, usb-c" },
            { label: "power",        value: "5v logic buck, 5v 3a servo buck, 3.3v ldo" },
            { label: "designed in",  value: "kicad" },
            { label: "status",       value: "rev 0.1 ordered" },
        ],
        future: [
            "assemble the first board and see if it powers on",
            "write drivers for the dps368 and the new imu",
            "check the two footprints i couldnt verify",
            "get it into teddy and log a flight",
            "rev 0.2 w whatever rev 0.1 teaches me",
        ],
        related: ["teddy", "bobo", "rocketsys"],
    },

    {
        id: "bobo",
        title: "bobo",
        tagline: "smaller size model rocket with electronic avionics",
        tags: ["rocketry", "3d printing"],
        thumbnail: "assets/bobo-nose-h.jpg",
        featured: true,
        overview: [
            "bobo is my first rocket that actually had some kind of life in it. it's a bt50 sized. nose cone, fins and avionics bay are all 3d printed. ",
            "the av bay slides out of the nose cone so i can access the electronics. the whole thing is small enough use a ejection charge from the motor itself without using black powder which i was struggling to get my hands on. but it was the start of me learning how rockets work, what sections they need and flight parameters to dial in for teddy (my bigger rocket).",
        ],
        gallery: [
            { src: "assets/bobo-firstflight.mp4",     caption: "first flight" },
            { src: "assets/bobo-nose-h.jpg",          caption: "printed nose + body" },
            { src: "assets/bobo-fins-front-h.jpg",    caption: "printed fin + motor case" },
            { src: "assets/bobo-avbay-front-h.jpg",   caption: "av bay - pico version" },
            { src: "assets/bobo-avbay-back-v.jpg",    caption: "av bay on its own" },
        ],
        features: [
            "fully 3d-printed airframe — nose, body, fin can, av bay",
            "removable avionics bay that slots into the body",
            "small bt50, launches off a normal pad",
        ],
        development: [
            { title: "v1 — first flight (pico)", text: "flew on a raspberry pi pico. the flight itself was fine, but power was the weak spot. the pico kept browning out, and i ended up heatshrinking the positive lead right there on the launchpad to turn it on. worked, but it was def janky." },
            { title: "relaunch — esp32-c3 (in progress)", text: "moving the av bay onto a seeed studio xiao esp32-c3. i added an actual power button so i can arm it right before launch instead of messing w a loose wire, and a little led on the av-bay battery so i can just look and tell if it's on." },
        ],
        technical: [
            { label: "class",              value: "bt50" },
            { label: "airframe",           value: "3d printed" },
            { label: "avionics (v1)",      value: "rpi pico" },
            { label: "avionics (v2)",value: "seeed xiao esp32-c3" },
        ],
        future: [
            "actually fly the esp32-c3 version",
            "onboard logging thats clean w rolling avg",
            "eventually air-launch it off the launch quad",
        ],
        related: ["teddy", "launchquad", "rocketsys"],
    },

    {
        id: "teddy",
        title: "teddy",
        tagline: "bobos big brother, w a swappable payload bay",
        tags: ["rocketry", { label: "in progress", variant: "yellow" },"3d printing"],
        thumbnail: "assets/teddy-avbay-standing.jpg",
        thumbnailPosition: "center 40%",
        overview: [
            "teddys bobos big brother, a bt80 thats still being built. its where most of my time has gone lately.",
            "the main idea now is a modular payload system. theres a bay w a central bus and modules plug into it, so i can swap what the rocket carries without rebuilding and rewiring it every time. theres no standard way a module should plug into a rocket, so i had to come up w my own connector.",
            "the computer side is still an esp32-c3 on an expansion board w an mpu6050, plus a bmp280 barometer on the sensor rail over i2c, all powered off a 2s pack through a mini 360 buck converter. the plan is to replace that stack w monkeyfms, the flight computer im designing. for control i went w fins, theres four servos in the fin section.",
        ],
        gallery: [
            { src: "assets/teddy-avbay-standing.jpg",  caption: "av bay standing up" },
            { src: "assets/teddy-avbay-render.png",    caption: "av bay render" },
            { src: "assets/teddy-avbay-assembled.jpg", caption: "av bay assembled" },
            { src: "assets/teddy-baro-rail.png",       caption: "bmp280 on the sensor rail" },
            { src: "assets/teddy-sled-out.jpg",        caption: "computer sled slid out" },
            { src: "assets/teddy-bench.jpg",           caption: "wiring the computer side" },
            { src: "assets/teddy-magnet-layout.png",   caption: "magnet layout for the sled" },
            { src: "assets/teddy-gyroid.png",          caption: "denser gyroid on the centre piece" },
            { src: "assets/teddy-qd-plug.jpg",         caption: "quick-disconnect plug" },
            { src: "assets/teddy-offset-payload.png",  caption: "offset demo payload" },
            { src: "assets/teddy-fin-servos.jpg",      caption: "four servos on the fin mount" },
            { src: "assets/teddy-fin-side.jpg",        caption: "fin section from the side" },
            { src: "assets/teddy-fin-section.jpg",     caption: "fin section w the funnel on top" },
            { src: "assets/teddy-funnel-sensor.jpg",   caption: "pressure sensor at the bottom of the funnel" },
        ],
        features: [
            "bt80 airframe size",
            "payload bay w a central bus and swappable modules",
            "computer sled that slides out of its casing, held by magnets",
            "quick-disconnect plug for payloads lower in the airframe",
            "four servo driven fins",
            "esp32-c3 + mpu6050 + bmp280, 2s through a buck converter",
        ],
        development: [
            { title: "picking a connector", text: "i thought designing my own connector would be the hard part, but deciding which layout to use was harder. i had a few that all sort of worked and each one traded something off. the one that held the most securely was the hardest to swap, and the cleanest looking one probably wouldnt survive vibration." },
            { title: "sled + magnets", text: "the computer sits on a sled that slides out of its casing so i can get to the wiring. its held by four magnets in an alternating n/s pattern (a halbach style layout), so it stays put but i can still pull it out quickly." },
            { title: "the piece that kept getting loaded", text: "during testing i noticed a lot of load on the internal piece that guides the sled into place along a metal shaft, so i reprinted the centre of it w a much denser gyroid infill." },
            { title: "quick-disconnect plug", text: "some payloads sit further down the airframe, away from the computer, so they connect through a quick-disconnect plug. when the nose and computer get blown off at ejection, the plug is built so the signal leads pull out first and the power leads after, so nothing lower in the rocket gets shorted on the way out." },
            { title: "offset demo payload", text: "the first payload that lives away from the computer is a demo one. it carries a 6-axis imu, a barometer, a magnetometer, a few air quality sensors and its own parachute." },
            { title: "fin section", text: "four servos sit in a printed mount in the fin section, one per fin. theres also a funnel on top w a pressure sensor at the bottom of it." },
            { title: "what i learnt", text: "i couldnt rely on the printer to get a critical fit exactly right. sanding the contact surface by hand until it fit was faster than printing a whole new part. i also wish id spent more time in cad before building, i lost a lot of time regrouping after finding an oversight halfway through." },
        ],
        technical: [
            { label: "class",        value: "bt80" },
            { label: "compute",      value: "esp32-c3 + expansion board (monkeyfms next)" },
            { label: "sensing",      value: "mpu6050 + bmp280 on the sensor rail" },
            { label: "power",        value: "2s → mini 360 buck" },
            { label: "control",      value: "4 fin servos" },
            { label: "sled",         value: "slides out, 4 magnets" },
            { label: "payload link", value: "quick-disconnect, signal breaks before power" },
        ],
        future: [
            "ground test the payload bay and the connector",
            "first launch w at least one module installed",
            "move the avionics onto monkeyfms",
            "air-launch like bobo",
            "model different compounds of rocket propellant, potentially subsections"
        ],
        related: ["monkeyfms", "bobo", "launchquad", "rocketsys"],
    },

    {
        id: "launchquad",
        title: "launch quad",
        tagline: "bobo and teddys final test rig",
        tags: ["drones", "3d printing", "carbon fiber"],
        thumbnail: "assets/launchquad-final-h.jpg",
        overview: [
            "this was my first major accident, i had cut my right pinky while working on the arming states during testing on the V1 frame. i took a long break from drones because i was scared of getting near props again. while i was healing i got into rockets.",
            "once i was back i finished it off on a proper carbon frame. by then i was way more into the rocket side, so the launch quad kind of found a new job, it's meant to carry bobo and teddy up and air-launch them instead of launching everything off the ground.",
        ],
        gallery: [
          
            { src: "assets/launchquad-final-v.jpg",  caption: "finished carbon build" },
            { src: "assets/launchquad-built.jpg",    caption: "the earlier 3d-printed frame" },
            { src: "assets/launchquad-assembly.jpg", caption: "assembly" },
            { src: "assets/launchquad-underside.jpg",caption: "underside" },
        ],
        features: [
            "3d-printed prototype frame to final carbon build",
            "meant to lift and air-launch small to large size rockets",
            "carbon frame on the finished version so it's lighter + stiffer",
        ],
        development: [
            { title: "prototype — printed frame", text: "first version was a 3d-printed frame. it flew, but it was heavy and a bit flexy. this caused vibrations sent to the flight controller which ultimately caused my injury as the arming state were getting toggled." },
            { title: "the break", text: "researched heavily on what had actually happened and how i could prevent it fropm happening again. " },
            { title: "final — carbon", text: "once i felt comfortable again i had worked on rockets and had an idea to create a method of launching them higher in the atmosphere to reduce overall launch fuel required and higher altiude with minimized fuel weight." },
        ],
        technical: [
            { label: "frame (final)", value: "carbon fiber" },
            { label: "frame (proto)", value: "3d printed" },
            { label: "purpose",       value: "air-launch platform" },
        ],
        future: [
            "actually air-launch bobo off it",
            "mount the release system (rl-sys) underneath",
        ],
        related: ["bobo", "teddy", "rocketsys"],
    },

    {
        id: "rocketsys",
        title: "rl-sys",
        tagline: "the release mechanism that drops a rocket off the quad.",
        tags: ["rocketry", "mechanisms", { label: "in progress", variant: "yellow" }],
        thumbnail: "assets/rocketsys-latched.jpg",
        overview: [
            "rl-sys is the part of the system that allows the rocket to be carried and released off the launching system. right now ive adapeted it for a drone. but it can be variated for almost anything.",
            "rl-sys is very early in its development as i need to finish building rockets to understand what components it needs from the drone or the launch pad to send and verify w the rocket before actually adding pogo pins and/or pneuamtic releases for internal gases.",
        ],
        gallery: [
            { src: "assets/rocketsys-latched.jpg",      caption: "latched" },
            { src: "assets/rocketsys-unlatched.jpg",    caption: "unlatched" },
            { src: "assets/rocketsys-release.jpg",      caption: "release" },
            { src: "assets/rocketsys-controlboard.jpg", caption: "control board" },
        ],
        features: [
            "latching hold-and-release for a rocket or payload",
            "custom control board",
            "can be mounted on any launch vehicle",
        ],
        development: [
            { title: "progress", text: "the mechanism and the board work on the havent gone up on the launch quad yet. ive tested by dropping it from my balcony and it works very well. some potential design changes could be to improve the interaction the lever has before it completely loses contact with the rocket or payload." },
        ],
        technical: [
            { label: "type",    value: "latch + release" },
            { label: "control", value: "custom board" },
        ],
        future: [
            "more photos of it after i finalize requirements",
            "real air launch off the launch quad",
        ],
        related: ["launchquad", "bobo", "teddy"],
    },

    {
        id: "swift",
        title: "swift",
        tagline: "low-cost search-and-rescue drone swarm.",
        tags: ["drones", "swarms", "python", "ml", "winner"],
        thumbnail: "assets/swift-finishedbuild.jpeg",
        overview: [
            "swift is a search-and-rescue (SAR) drone project i did with two friends. the idea is a swarm of cheap drones, under about $200 each. That cover a search area together instead of relying on one expensive one. one drone acts as the leader and does the path planning, and the rest just hold formation off it.",
            "we took it to crsef and wssef (the washington state science and engineering fair) and it ended up placing first in engineering, which was exciting for us and motivated me. it's all open source.",
        ],
        gallery: [
            { src: "assets/swift-finishedbuild.jpeg", caption: "leader node" },
            { src: "assets/swift-minibuild.jpeg",     caption: "smaller follower" },
            { src: "assets/swift-fcpcb.png",          caption: "custom flight controller" },
            { src: "assets/swift-oldplanner.png",     caption: "mission planner" },
            { src: "assets/swift-olddashboard.png",   caption: "ground dashboard" },
            { src: "assets/swift-trifold.jpg",        caption: "the fair board" },
        ],
        features: [
            "leader-follower setup so one drone plans, the rest follow",
            "artificial potential fields for spacing + obstacle avoidance so they don't hit each other basically magnet repulsion",
            "four search patterns tested (expanding square came out best)",
            "ir sensing to pick up heat signatures from the air",
            "kept under 249g so it stays clear of faa part 107",
            "desktop app to draw the search area and watch each drone",
            "complete simulation of the paths before deployment",
            "fully open source with easy to access api's"
        ],
        development: [
            { title: "search patterns", text: "tried expanding square, random walk, lawnmower, and spiral against coverage, time and battery. expanding square won on balance with around 80% coverage without eating too much time or battery. spiral was good for weird-shaped areas and kind of bad at everything else." },
        ],
        technical: [
            { label: "coordination", value: "leader–follower + apf" },
            { label: "language",     value: "python" },
            { label: "sensing",      value: "ir heat detection" },
            { label: "weight",       value: "<249g (faa part 107)" },
            { label: "cost",         value: "~$200 / drone" },
        ],
        future: [
            "ir tells you something's warm but not what it is we want to add vision + lidar so it can tell a person from a car",
            "right now it leans hard on the leader; would like the drones thinking more on their own",
            "only tested with one follower so far, needs a real multi-drone run",
        ],
        links: [
            { label: "github", url: "https://github.com/georgemonkey/SWIFT" },
        ],
        related: ["ardms", "launchquad"],
    },

    {
        id: "ardms",
        title: "ardms",
        tagline: "autonomous flight firmware for my drones.",
        tags: ["drones", "firmware", "python", "embedded"],
        thumbnail: "assets/ardms-testrig.jpeg",
        overview: [
            "ardms is firmware i wrote so my drones can fly autonomous routes without needing the big flight stacks like ardupilot or inav. i actually started it because am32 firmware got hard to get in the us for a while and i still wanted to keep flying. it's meant to be super duper simple, it talks to betaflight and its forks, does mosfet-based esc control, and calibrates its own pid loops.",
            "the pid calibration is the part i like the most. you strap the drone down and it runs each axis, measures the power curves, and works out p, i and d from that instead of me guessing. gps waypoints are just simple line-following between points.",
            "i first tested it on a 5-inch quad, that's what's in most of these pics. i had to extract the 5in frame and its parts for the launch quad project, so i built the test quad specifically to test on ardms. it also gave me a bunch of aggresive power curves to try on without harming my expensive parts",
        ],
        gallery: [
            { src: "assets/ardms-testrig.jpeg", caption: "test rig" },
            { src: "assets/ardms-mosfet.jpeg",  caption: "mosfet switching" },
            { src: "assets/ardms-fctest.mp4",   caption: "fc+betaflight fork testing" },
        ],
        features: [
            "autonomous routes off a gps module",
            "auto pid calibration by measuring power curves on a strapped down drone",
            "talks to betaflight + its forks",
            "mosfet-based esc control",
            "full-duplex serial so there's bandwidth for dshot",
            "fully opensource"
        ],
        technical: [
            { label: "language",    value: "python" },
            { label: "esc control", value: "mosfet manipulation + dshot" },
            { label: "boards",      value: "am32 / f405" },
            { label: "link",       value: "betaflight-compatible" },
        ],
        related: ["testquad", "launchquad"],
    },

    {
        id: "testquad",
        title: "test quad",
        tagline: "custom carbon quad i built just to test ardms.",
        tags: ["drones", "carbon fiber", "testing"],
        thumbnail: "assets/testquad-carbonframe.jpg",
        overview: [
            "this quad exists purely for testing on ardms and for fun. i had tons of fun 3d printing and desiging the frame over and over again while i tested in using fusions dynamic stress tools. then once i had tested a frame over and over again in sims i had printed it then tested it with bunch of live testing via loadcells and motor vibration to imu tests. i had decided i wanted to manufacture my first piece of carbon fiber. this was the first piece, i learnt a lot in manufacturing and the tooling of it. i loved the final result and how simple it was. it was a good winter break project.",
        ],
        gallery: [
            { src: "assets/testquad-carbonframe.jpg", caption: "bare carbon frame" },
            { src: "assets/testquad-assembly.jpg",    caption: "assembly" },
        ],
        features: [
            "custom carbon frame",
            "dedicated testbed",
            "much less expensive to fix when the firmware does something intended",
        ],
        technical: [
            { label: "frame",   value: "custom carbon fiber" },
            { label: "purpose", value: "ardms firmware testing" },
        ],
        related: ["ardms", "launchquad"],
    },

    {
        id: "printer",
        title: "custom printer",
        tagline: "the printer that built everything",
        tags: ["3d printing", "klipper", "thermal dynamics"],
        thumbnail: "assets/printer-v2-close.jpg",
        overview: [
            "this is my printer, which i've basically rebuilt from the ground up more than once. the current version runs klipper with a web dashboard and it's actually tuned properly — input shaping off an accelerometer, cable chains, the whole thing.",
            "the first build mostly taught me what not to do. the wiring was a mess and the motion system wasn't great. v2 fixed most of that.",
        ],
        gallery: [
            { src: "assets/printer-v2-close.jpg",       caption: "current build" },
            { src: "assets/printer-v2-far.jpg",         caption: "current build" },
            { src: "assets/printer-v2-monitor.jpg",     caption: "klipper dashboard on the monitor" },
            { src: "assets/printer-v2-cablechain.jpg",  caption: "cable chains" },
            { src: "assets/printer-v2-dashboard.jpg",   caption: "web dashboard" },
            { src: "assets/printer-v2-inputshaper.jpg", caption: "accelerometer for input shaping" },
            { src: "assets/printer-v2-xresonance.png",  caption: "x resonance sweep" },
            { src: "assets/printer-v2-yresonance.png",  caption: "y resonance sweep" },
            { src: "assets/printer-v1-assembly.jpeg",   caption: "v1 — assembly" },
            { src: "assets/printer-v1-finished.jpeg",   caption: "v1 — finished" },
            { src: "assets/printer-v1-mainboard.jpeg",  caption: "v1 — wiring" },
        ],
        features: [
            "klipper + web dashboard",
            "input shaping tuned off an accelerometer (x/y resonance sweeps)",
            "cable chains so the wiring stops flexing around",
        ],
        development: [
            { title: "v1 — first build", text: "got it working but the wiring was rough and the motion system flexed. mostly a learning build." },
            { title: "v2 — rebuild", text: "cleaner wiring, cable chains, and actual klipper resonance tuning. runs way better." },
        ],
        technical: [
            { label: "firmware", value: "klipper" },
            { label: "tuning",   value: "accelerometer input shaping" },
        ],
    },

    {
        id: "ampdetect",
        title: "ampdetect",
        tagline: "current-based stall detection so our vex motors stop cooking.",
        tags: ["vex", "c++", "data"],
        thumbnail: "assets/ampdetect-graph1.png",
        thumbnailPosition: "top",
        overview: [
            "this season our vex robot's intake would overheat every time it filled up with blocks — the motors would stall, pull a bunch of current, and just sit there cooking. we didn't have time to rebuild the intake, so i fixed it in code instead.",
            "ampdetect watches each motor's rpm, current draw and temperature and works out when it's actually stalled versus just working hard. when it catches a stall it backs the motor off, but the driver can still override during scoring. i tested a bunch of threshold sets — those graphs are that — and the 12th one was the keeper.",
        ],
        gallery: [
            { src: "assets/ampdetect-demo.mp4",   caption: "in a match" },
            { src: "assets/ampdetect-graph1.png", caption: "rpm / current / stall state per motor" },
            { src: "assets/ampdetect-graph2.png", caption: "another threshold set" },
            { src: "assets/ampdetect-graph3.png", caption: "threshold tuning" },
            { src: "assets/ampdetect-graph4.png", caption: "threshold tuning" },
        ],
        features: [
            "watches rpm + current + temperature together, not just one",
            "backs off power on a real stall, ignores normal load",
            "driver override for scoring",
            "killed the overheating for the rest of the season",
        ],
        development: [
            { title: "tuning", text: "tested around 25 threshold configs, 12 made it to actual data analysis. plotted current, rpm and temp for each and picked the one that caught stalls without nagging during normal intaking." },
        ],
        technical: [
            { label: "language", value: "c++" },
            { label: "signals",  value: "rpm + current + temp" },
            { label: "plots",    value: "matplotlib" },
        ],
    },

    {
        id: "chackathon",
        title: "mosquito guard",
        tagline: "hackathon build — sensor box that flags mosquito breeding risk.",
        tags: ["esp32", "iot", "hardware"],
        thumbnail: "assets/chackathon-finished1.jpeg",
        overview: [
            "mosquito guard is a little battery-powered sensor box that tracks temperature and humidity and works out how good the conditions are for mosquitoes to breed. me and my team built it in a day for the 2025 chameleon hackathon out of an esp32, a dht11 and an oled, all in a 3d-printed case. it ended up placing first, which was a nice surprise for a ~$30 build.",
            "it runs its own wifi access point so you connect straight to it — no internet needed — and it serves a little dashboard with graphs. the risk score is weighted 60% temperature, 40% humidity, based on what actually matters for breeding.",
        ],
        gallery: [
            { src: "assets/chackathon-finished1.jpeg", caption: "finished build" },
            { src: "assets/chackathon-finished2.jpeg", caption: "finished build" },
            { src: "assets/chackathon-iso.png",        caption: "case cad" },
            { src: "assets/chackathon-proto1.jpeg",    caption: "breadboard prototype" },
            { src: "assets/chackathon-dashboard.png",  caption: "the dashboard it serves itself" },
            { src: "assets/chackathon-slide1.jpg",     caption: "presentation" },
            { src: "assets/chackathon-slide2.jpg",     caption: "presentation" },
        ],
        features: [
            "temp + humidity → live breeding-risk score",
            "runs its own wifi hotspot, no internet needed",
            "web dashboard with graphs it serves itself",
            "oled shows the connection info",
            "3d-printed case, ~$30 in parts",
        ],
        development: [
            { title: "built in a day", text: "breadboarded the esp32 + dht11, wrote the risk function, threw together a single-page dashboard it serves itself, and printed a case during the event. presented it and somehow won." },
        ],
        technical: [
            { label: "board",   value: "esp32 (ap mode)" },
            { label: "sensor",  value: "dht11" },
            { label: "display", value: "ssd1306 oled" },
            { label: "cost",    value: "~$30" },
        ],
        links: [
            { label: "github", url: "https://github.com/georgemonkey/chameleon-hackathon" },
        ],
    },
    

];

/* ---- helpers used by the renderers (don't edit) ---- */

function getProject(id) {
    return PROJECTS.find(p => p.id === id);
}

function projectUrl(p) {
    return `${encodeURIComponent(p.id)}.html`;
}

function isVideo(src) {
    return /\.(mp4|mov|webm)$/i.test(src);
}

/* normalize a gallery item to {src, caption} */
function mediaItem(item) {
    return typeof item === "string" ? { src: item, caption: "" } : item;
}
