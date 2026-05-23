async function loadSPC(){

const outlooks = document.getElementById(
"outlooks"
);

const watches = document.getElementById(
"watches"
);

const meso = document.getElementById(
"meso"
);

/* DAY OUTLOOKS */

outlooks.innerHTML =

`
<ul>

<li>

<a
href="https://www.spc.noaa.gov/products/outlook/day1otlk.html"
target="_blank">

Day 1 Convective Outlook

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/outlook/day2otlk.html"
target="_blank">

Day 2 Convective Outlook

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/outlook/day3otlk.html"
target="_blank">

Day 3 Convective Outlook

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/exper/day4-8/"
target="_blank">

Day 4–8 Outlooks

</a>

</li>

</ul>
`;

/* WATCHES */

watches.innerHTML =

`
<ul>

<li>

<a
href="https://www.spc.noaa.gov/products/watch/"
target="_blank">

Tornado Watches

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/watch/"
target="_blank">

Severe Thunderstorm Watches

</a>

</li>

</ul>
`;

/* MESOSCALE */

meso.innerHTML =

`
<ul>

<li>

<a
href="https://www.spc.noaa.gov/products/md/"
target="_blank">

Active Discussions

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/md/"
target="_blank">

Potential Severe Areas

</a>

</li>

<li>

<a
href="https://www.spc.noaa.gov/products/md/"
target="_blank">

Watch Coordination

</a>

</li>

</ul>
`;

}

loadSPC();

/* refresh every 5 min */

setInterval(
loadSPC,
300000
);