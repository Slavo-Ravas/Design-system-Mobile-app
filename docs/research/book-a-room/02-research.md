# 2. Research: book a room

Done on 2026-12-22. **[FACT – source]** was read on the source itself, **[SEEN – app]** was seen on screenshots of the
app in Mobbin, **[REPORTED]** comes only from a search summary because the page could not be opened, **[ASSUMPTION]** is
our judgement. There is no data from real users.

**Looked at:** Peerspace (renting spaces, the whole booking flow), Klook, Warby Parker, Rivian, Careem, Airbnb,
Fresha, Instacart and Booking.com (choosing a time), TheFork, GetYourGuide, Beli, Vrbo, Zomato and Shangri-La Circle
(my bookings), all iOS. Microsoft Outlook and Robin from the web. Mobbin gave no dedicated office booking app for our
search, so the patterns come mostly from paid services: payment, reviews and photos were left out on purpose.

## Summary
1. **Office tools ask for the time first, then the room.** Outlook takes the start and end, then offers rooms in the
   chosen building. [FACT – [Microsoft](https://support.microsoft.com/en-us/outlook/use-the-scheduling-assistant-and-room-finder-for-meetings-in-outlook)]
   Robin's phone app also sets date and time, then filters by capacity and amenities. [REPORTED –
   [Robin](https://support.robinpowered.com/hc/en-us/articles/13081269617165-How-to-book-a-room-on-the-mobile-app)]
2. **Marketplaces go the other way:** the space first, then its time. [SEEN –
   [Peerspace](https://mobbin.com/flows/1baa0307-f011-4f00-9837-143712d12b0f)] It suits spaces that differ a lot.
   Meeting rooms mostly differ in size. [ASSUMPTION]
3. **People take rooms that are too big.** 53 % of meetings used a larger room although the right size was free when
   they started; groups of four did so 74 % of the time. Measured on 154 office floors of 20 organisations, January to
   June 2025, by a company that sells occupancy sensors. [FACT – [Density](https://density.io/benchmark/q3-2025)]
   So the app should put the best fitting room first, not only filter out the small ones.
4. **Times are offered, not typed:** a row of days and a list or grid of times that can be booked. [SEEN –
   [Warby Parker](https://mobbin.com/screens/69b6baa5-99c9-4bbd-99af-2eb6b1476390),
   [Fresha](https://mobbin.com/screens/320118ad-a8ce-43d9-b8ed-25043175468d),
   [Booking.com](https://mobbin.com/screens/5c354f54-dd59-434c-b906-070c867c64d3)]

## 1. Rooms
**Patterns**
- Outlook on the web and Windows filters by type, capacity, floor and features. Its phone section describes only
  choosing the building. [FACT – Microsoft, as above]
- Airbnb keeps the number of people and the date above the list of times, so both can be changed without leaving.
  [SEEN – [Airbnb](https://mobbin.com/screens/5ad1b5dd-4c75-4df1-bcf5-109994a8f7bf)]

**Recommendation**
- The time is always visible at the top with a default filled in; free rooms are below it at once.
- Order by fit: the smallest room that is big enough comes first, then the nearest floor.
- "Free until 10:30" in words. Colour alone must not carry it. [FACT –
  [WCAG 1.4.1, level A](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)]

**Possible directions (for the variants)**
| | Principle | Good for | Risk |
|---|---|---|---|
| A. Time first | Time and people on top, a list of free rooms below | Planning ahead, the known order | The time must be set before the list is useful |
| B. Room first | All rooms with their day drawn as a strip of free and taken time; tap a free part | People with a favourite room, flexible time | Dense on a phone; the strip needs a text version for screen readers |
| C. Find me one | "Free now" with one suggested room and one button; other rooms below | Booking on the way to a meeting | A wrong suggestion costs trust; planning ahead takes an extra step |

## 2. Room detail
**Patterns**
- Peerspace puts capacity in a short row of facts and the main button in a fixed footer. [SEEN – Peerspace, as above]
- Two wheels, from and to, with a line saying that the space is available. [SEEN – Peerspace, as above]
- A grid of times is quick to scan but gets long: Klook shows 26 at once. [SEEN –
  [Klook](https://mobbin.com/screens/48f08d83-503f-4ce4-9d5b-2dab5357de03)]
- Careem says when the service ends as the start is chosen. [SEEN –
  [Careem](https://mobbin.com/screens/d40a71b7-49d8-4e5e-83ab-f56cad1334ce)]

**Recommendation**
- The time chosen on the first screen comes along, the person does not choose it again.
- Start and length (30 min, 1 h…) rather than start and end; the end is written out. Office hours in steps of 15
  minutes make 40 start times, so show the free ones around the chosen time first.

**Possible directions:** a list of the day's free and taken blocks · a grid of start times (`TimePresets`) · the time
pickers of the system.

## 3. Confirm booking
**Patterns**
- Peerspace asks for details on one screen and shows a summary on the next. [SEEN – Peerspace, as above] That is
  for a paid request; here one field and a summary fit on one screen. [ASSUMPTION]
- After sending, it returns to the start with a short message "Booking sent!". [SEEN –
  [Peerspace](https://mobbin.com/flows/8dd92276-1cb7-466e-b404-9f58be7328e1)]

**Recommendation**
- One screen: summary, optional name, one button. After success go to My bookings, where the new booking is the proof,
  with a toast.
- If the room was taken meanwhile, say so above the summary and offer rooms for the same time. Keep the name.

**Possible directions:** its own screen · a bottom sheet over the detail. The sheet is quicker but design rule L-09
wants forms with typing as screens, so it would be an exception.

## 4. My bookings
**Patterns**
- Upcoming first, past ones apart. [SEEN – [Beli](https://mobbin.com/screens/03cb7619-68e6-4030-91ec-70b6a18cae7c),
  [Zomato](https://mobbin.com/screens/b2da1a7b-4031-4299-88e6-4942956cd1bc)]
- Cancel is either right on the row ([TheFork](https://mobbin.com/screens/0a4043a9-cf05-4172-9110-ad0dae6cbf20)) or in
  the detail, in red and apart from the rest
  ([GetYourGuide](https://mobbin.com/screens/85945c38-4dff-48d1-a783-8902fe1b7994)). [SEEN]

**Recommendation**
- Only upcoming bookings, grouped by day. The past is out of scope.
- Tapping a booking opens a small sheet with its facts and Cancel booking, then the system dialog asks (rule B-05).
  Cancel on every row would be tapped by mistake. [ASSUMPTION]

## Standards
- **Touch size:** at least 24 × 24 is the AA minimum. [FACT –
  [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)] Our rule D-01 asks for 48, which
  matters for the grid of times and the strip in direction B.
- **Privacy:** other people's meetings show only as "Taken" (approved in phase 1).
- **Permissions, regulation:** none needed for this scope.

## Risks and what we don't know
- Whether people here book mostly for now or ahead decides between A, B and C. No data. [ASSUMPTION: mostly for now]
- No figures were found on bookings that nobody comes to. Checking in at the room stays out of scope.
- Robin's help pages refuse automated reading, and one often quoted study of meeting sizes is no longer online, so
  its numbers were not used.
