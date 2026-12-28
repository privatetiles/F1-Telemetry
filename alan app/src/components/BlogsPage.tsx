import { useEffect } from 'react'
import './BlogsPage.css'

const sections = [
  'Half a tenth in Hungary',
  'Two wrongs make a 1:32',
  'Flat out and slowing down',
  'What’s in a final corner?',
  'The teammate problem',
  'Looking ahead to 2027',
]

type FigureProps = {
  name: string
  width: number
  height: number
  alt: string
}

function DataFigure({ name, width, height, alt }: FigureProps) {
  const src = `/blogs/2026-qualifying-part-1/${name}.png`
  return (
    <a className="blog-figure" href={src} target="_blank" rel="noopener noreferrer" title="Open full-size image in a new tab">
      <img src={src} width={width} height={height} alt={alt} loading={name === 'hungary' ? 'eager' : 'lazy'} />
    </a>
  )
}

export default function BlogsPage() {
  useEffect(() => {
    const title = document.title
    document.title = 'What I got wrong about F1 qualifying in 2026 · Part 1 | F1vis'
    return () => { document.title = title }
  }, [])

  function showSection(index: number) {
    const heading = document.getElementById(`blog-section-${index}`)
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'start' })
  }

  return (
    <main className="blogs-page" aria-labelledby="blog-title">
      <article className="blog-article">
        <header className="blog-masthead">
          <div>
            <div className="blog-kicker">Blogs <span>/</span> Season recap <span>/</span> Part 1</div>
            <h1 id="blog-title">What I got wrong about <em>F1 qualifying</em> in 2026</h1>
            <div className="blog-byline">By Keji <span>6 min read</span></div>
          </div>
          <DataFigure name="hungary" width={1040} height={724} alt="Hungaroring qualifying. My prediction of 1:17.157 was 0.050 seconds faster than Norris’s 1:17.207 pole." />
        </header>

        <div className="blog-layout">
          <nav className="blog-contents" aria-label="In this post">
            <h2>In this post</h2>
            {sections.map((section, i) => (
              <button key={section} onClick={() => showSection(i)}>
                {section}
              </button>
            ))}
          </nav>
          <div className="blog-body">
            <section aria-labelledby="blog-section-0">
              <h2 id="blog-section-0" tabIndex={-1}>{sections[0]}</h2>
              <p>Happy holidays, everyone!</p>
              <p>2026 has been… wild. Expectations for myself, F1, and just about anything else have been blown out of the water. I thought it’s time to look back at the good, bad, and the ugly. The first race I thought of was Hungaroring. When Lando posted a <strong>1:17.207</strong> for pole, I almost jumped for joy… not because I support Lando. I don’t support Lando. In fact I only jumped for joy when I remembered that I had predicted a <strong>1:17.157</strong>. I was, by a stroke of luck, pure skill, or some miracle, <strong>exactly half a tenth of a second off.</strong></p>
            </section>
            <section aria-labelledby="blog-section-1">
              <h2 id="blog-section-1" tabIndex={-1}>{sections[1]}</h2>
              <p>For those of you who don’t follow F1, I’ve been trying to predict the results of F1 races, including everyone’s qualifying times. Whoever qualifies first sets the <strong>“pole time”</strong> and starts ahead of everyone in “pole position”, and I’ve been trying to nail down the pole time for every race, in addition to calibrating the relative pace of everyone else. In other words, what times will each of the 22 drivers set?</p>
              <p>I did this in two parts back in the start of the year, so there are naturally two parts to this analysis. I started with predicting the pole time, then predicted everyone else’s tiem around it.</p>
              <p>Suppose I predicted a pole time of 1:30 and figured that a certain driver would qualify 2 seconds off pole. I would then add those 2 seconds (<strong>the differential</strong>) to the pole time and predict that he’d do a 1:32. Come qualifying, he does a 1:32. Great, I got it spot on! Well, if the pole time was actually a 1:31, I would congratulate myself on getting the prediction right, having gotten <strong>BOTH</strong> parts of the methodology (pole time and differential) wrong.</p>
              <p>Here’s where most of the error comes from. About 1 in 6 was from misjudging the regulations and making the whole field too fast or too slow. 1 in 5 came from misjudging the gaps between teammates. The rest? <strong>62% was from misjudging the gaps between teams.</strong> In one race, this figure was over 80%! So, how did the change in regulations affect everyone? Why did I keep overestimating some teams and underestimating others? And how did I fare predicting the difference between two drivers in the same car?</p>
              <DataFigure name="differentials" width={1360} height={500} alt="Share of squared gap error over 97 teammate pairs. Between teams 62.5%, teammates 21.2%, field-wide 16.3%. At Silverstone, teams accounted for 82.6%." />
            </section>
            <section aria-labelledby="blog-section-2">
              <h2 id="blog-section-2" tabIndex={-1}>{sections[2]}</h2>
              <p>The regulations made predicting the pole time difficult. I was really poking in the dark with this one, and I’m pleasantly surprised I didn’t predict anything completely bonkers. For starters, the <a href="https://corp.formula1.com/f1-2026-regulations-terminology-update/" target="_blank" rel="noopener noreferrer">2026 cars</a> had less downforce and less drag compared to their 2025 counterparts because they are smaller.. Basically, they would have to slow down more to make it around a corner, but could make up for lost time on the straights. Thus, <strong>the longer the straight, the better, right?</strong></p>
              <p>Mostly, yes. 2026 F1 cars sacrifice apex speed in the middle of a corner for acceleration out of it. At <a href="https://www.autosport.com/f1/news/the-data-that-reveals-how-different-spa-is-under-f1s-2026-rules/10840075/" target="_blank" rel="noopener noreferrer">Spa</a>, Kimi Antonelli was going considerably faster out of the hairpin-like La Source (Turn 1) than Lando Norris was a year ago. But, if you drive an 2026 F1 car down a long enough straight full throttle, you can actually start slowing down. This happens if the battery gets depleted, in a process called <strong>“clipping”</strong>. Thus, Antonelli’s 2026 lap slowed down on the back end of the Kemmel Straight and was much slower than Norris’ 2025 one heading into Les Combes (Turns 5-7).</p>
              <p>I’d kinda knew this was going to happen, but drastically underestimated this. Sure, the top speed between the 2026 car and 2025 car is different, but clipping made Antonelli <strong>1.4 seconds</strong> slower than I thought he would be. Similarly, the cars were also much slower at Baku and Monza, though this time I took this into account.</p>
              <DataFigure name="spa" width={1360} height={706} alt="Norris in 2025 vs Antonelli in 2026, in km/h. La Source braking 296 vs 283, Eau Rouge approach 307 vs 330, Kemmel peak 339 vs 328." />
            </section>
            <section aria-labelledby="blog-section-3">
              <h2 id="blog-section-3" tabIndex={-1}>{sections[3]}</h2>
              <p>Another thing I didn’t really predict was how differently the cars would do on similar-looking straights.</p>
              <p className="blog-question"><strong>Quiz time!</strong> What do the final corners of Suzuka, Barcelona, Budapest, and Zandvoort (ahead of long straights) have in common?</p>
              <p>They are all <strong>long, sweeping corners</strong> with really really long acceleration places, and <em>boy</em>, did the 2026 cars knock it out of the park in these tracks. Suzuka’s Spoon Curve is exactly as you think it is. A big long spoon with <em>so much room for traction</em>. You don’t brake around Barcelona’s final turn (okay fine maybe you lift a bit). The Hungaroring finishes with two big semicircles, and Zandvoort illustrates my point most clearly. The Arie Luyendyk corner has the curvature of a slightly bent ruler. On top of that, it’s banked. It’s all acceleration there.</p>
              <p>The result? The 2026 cars registered a top speed that was 11 km/h in Suzuka, 13 in Barcelona, and <strong>21 km/h in Budapest</strong>. The 2025 top speed at Zandvoort narrowly bested the 2026 one, but only because the 2026 weekend was wet. Frankly, it’s outrageous.</p>
              <DataFigure name="top-speeds" width={1360} height={912} alt="Qualifying peaks in km/h, 2025 to 2026. Suzuka 328 to 339, Barcelona 331 to 344, Hungaroring 324 to 345, Zandvoort 336 to 335, Baku 345 to 332, Monza 358 to 345." />
            </section>
            <section aria-labelledby="blog-section-4">
              <h2 id="blog-section-4" tabIndex={-1}>{sections[4]}</h2>
              <p>The second problem to solve is the differences between teammates. Of course, by midseason, it shouldn’t take a crystal ball to see that Pierre Gasly (qualifying specialist) would destroy Franco Colapinto (sophomore). It shouldn’t even take eyes to see that Fernando Alonso would wipe the floor with Lance Stroll.</p>
              <p>No surprises, then, that I correctly predicted that Gasly would beat Colapinto every single time. However, it’s difficult to pin down the exact margin here, which arguably matters more than getting the order right.. For example, I had Gasly beating Colapinto by <strong>roughly half a second</strong> at both Silverstone and Spa. When actual qualifying times landed, I found that Gasly beat Colapinto by almost a second at Silverstone and edged him out by <strong>less than a tenth</strong> in Spa. So, I managed to be wrong by almost half a second both times.</p>
              <p>Of course, the comparisons between other drivers tended to be a bit more kind, with each race basically a coinflip for most teammate pairs. I also noticed that the gaps between teammates tended to be smaller than I expected.</p>
              <p>With this in mind, I tried running the predictor, but <strong>halved the differentials between teammates</strong>.</p>
              <DataFigure name="teammates" width={1360} height={602} alt="Gasly over Colapinto. Forecast 0.484 seconds at both races, actual 0.976 at Silverstone and 0.061 at Spa. Halving teammate gaps reduced mean absolute error from 0.327 to 0.309 seconds over 97 pairs." />
            </section>
            <section aria-labelledby="blog-section-5">
              <h2 id="blog-section-5" tabIndex={-1}>{sections[5]}</h2>
              <p>So, what do I do for 2027? For one, I’ll have the luxury of using this year’s pole times as a reference without having to account for an entire overhaul of the car. <strong>I’ll differentiate between different straights.</strong> After all, I could be going ridiculously slow at the end of a straight but set a record in an earlier speed trap.</p>
              <p>For drivers? I dunno. Weighing more on recent form likely helps, as will halving the differentials. However, there were a few cases where the gaps were huge, mostly when one driver made a mistake. Oh well. I can’t predict that. Unless one of you has a crystal ball, then join the Discord server. <strong>Join it anyways.</strong></p>
              <p><a href="https://discord.gg/4ka3NK5SFA" target="_blank" rel="noopener noreferrer">https://discord.gg/4ka3NK5SFA</a></p>
              <p>Happy Holidays!</p>
            </section>
          </div>
        </div>
      </article>
    </main>
  )
}
