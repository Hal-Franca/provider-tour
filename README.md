# Provider Tour

Provider Tour is an educational travel-guide prototype created for a SENAC
Information Technology tech course. The project presents Seoul, South Korea as a
single place to start planning a trip instead of requiring visitors to search
separate websites for attractions, accommodation, food, and local services.

## Project scope

The English-language single-page site includes:

- Tours and activity ideas grouped by interest
- Hotels with basic descriptions, ratings, and indicative prices
- Restaurants with cuisines, meals, dietary information, and external links
- General services presented as travel-planning contacts
- A visual gallery and Seoul-focused introduction videos
- Responsive navigation and scroll animations

This is a front-end concept, not a booking platform. The newsletter,
booking, social media, and subscription-style interactions are intentionally
demonstrations and do not send data to a server.

## Content and attribution

Some links point to third-party websites for illustrative reference and may
change over time. Images of locations are used as travel-reference material.
The people shown in the services section are generated portraits from
[This Person Does Not Exist](https://thispersondoesnotexist.com/) and do not
represent real partners. Service-provider profiles and contact details in the
demo should not be treated as real businesses.

Before publishing the site publicly, review image, video, font, icon, and
third-party-link licenses and replace placeholder content with verified
information.

## Running locally

No build step is required. Clone or download the project and open
[`index.html`](./index.html) in a browser. A local static server is recommended
when testing media and external links, for example:

```text
python -m http.server
```

Then visit `http://localhost:8000`.

## Technology

- Semantic HTML
- CSS with responsive layouts
- Vanilla JavaScript
- Font Awesome icons via CDN
- AOS animations via CDN
- WebM video with MP4 fallback

## Future improvements

- Add a real booking/newsletter backend and form validation feedback
- Move destination content into structured data or a CMS
- Verify and date-stamp prices, opening hours, and external links
- Add a clear image-credit/licensing record
- Add a language switcher and travel accessibility information
