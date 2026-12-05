import type { CityResourcesContent } from "../types";

// /event-resources/chicago copy. SEO title, description and breadcrumbs live in
// shared/seo.ts. Items with a `url` are linked; the rest show as plain text.
export const chicagoResources: CityResourcesContent = {
  path: "/event-resources/chicago",
  heading: "Chicago Event Resources",
  intro: "Venues, planners, photographers and other vendors DJ Miss Haze works with in Chicago and across Illinois.",
  groups: [
    {
      heading: "Venues in Chicago",
      items: [
        { name: "Ada Street", url: "https://adastreetchicago.com" },
        { name: "The Bassment", url: "https://thebassmentchicago.com" },
        { name: "The Carter", url: "https://thecarterchicago.com/" },
        { name: "LUXBAR", url: "https://luxbar.com/" },
        { name: "Mrs. Murphy & Sons Irish Bistro", url: "https://irishbistro.com" },
        { name: "Private Dining by Sepia", url: "https://www.sepiachicago.com/privatedining" },
        { name: "Walden", url: "https://waldenchicago.com/" },
        { name: "The Wellsley", url: "https://www.wellsleychicago.com/" },
      ],
    },
    {
      heading: "Venues in the suburbs",
      items: [
        { name: "Barrington's White House", detail: "Barrington", url: "https://barringtonswhitehouse.com" },
        { name: "Cantigny Park", detail: "Wheaton" },
        { name: "Danada House", detail: "Wheaton", url: "https://danadahouse.org" },
        { name: "The Drake", detail: "Oak Brook" },
        { name: "Dunham Woods Riding Club", detail: "Wayne", url: "https://dunhamwoodsridingclub.com" },
        { name: "Morton Arboretum", detail: "Lisle", url: "https://mortonarb.org" },
        { name: "Riverside Receptions", detail: "Geneva", url: "https://riversidereceptions.com" },
        { name: "Society 57", detail: "Aurora", url: "https://society57.com" },
        { name: "Valladolid Banquet", detail: "Summit" },
        { name: "Warehouse 109", detail: "Plainfield", url: "https://warehouse109.com" },
      ],
    },
    {
      heading: "Venues further out in Illinois",
      items: [
        { name: "Allerton Park", detail: "Monticello", url: "https://allerton.illinois.edu" },
        { name: "Haven on the Farm", detail: "Edwards" },
        { name: "Heritage Harbor", detail: "Ottawa", url: "https://visitheritageharbor.com" },
        { name: "Pear Tree Estate", detail: "Champaign", url: "https://peartreeestate.com" },
      ],
    },
    {
      heading: "Corporate venues",
      items: [{ name: "University of Chicago", detail: "Chicago", url: "https://uchicago.edu" }],
    },
    {
      heading: "Planners",
      items: [
        { name: "C9 Weddings", url: "https://c9weddings.com" },
        { name: "Events by Tess", url: "https://eventsbytess.com" },
        { name: "Hillary Rae Events", url: "https://hr-events-inc.com" },
      ],
    },
    {
      heading: "Photographers",
      items: [
        { name: "Sydney Marie Photography", url: "https://sydneymariephotography.com/" },
        { name: "Christina", url: "https://millieraecophoto.com" },
        { name: "Sherah Grose", url: "https://sherah-g.com" },
      ],
    },
    {
      heading: "Videographers",
      items: [{ name: "Elle and Ashton", detail: "photo and video", url: "https://elleandashton.com" }],
    },
    {
      heading: "Hair and makeup",
      items: [
        { name: "Glam Atelier", url: "https://glamatelier.com" },
        { name: "Nia Dynasty", url: "https://niadynasty.com" },
      ],
    },
    {
      heading: "More vendors",
      items: [
        { name: "Tiffany Moore", detail: "violinist", url: "https://www.tiffanymooreviolin.com/" },
        { name: "99 Hausballoons", detail: "decor and rentals", url: "https://99hausballoons.com" },
      ],
    },
  ],
  overviewLink: { label: "All Event Resources", href: "/event-resources" },
  djPageLink: { label: "Chicago DJ & MC", href: "/chicago-dj" },
  serviceLinks: [
    { label: "Chicago Wedding DJ & MC", href: "/chicago-wedding-dj" },
    { label: "Chicago Corporate Event DJ & MC", href: "/chicago-corporate-event-dj" },
  ],
};
