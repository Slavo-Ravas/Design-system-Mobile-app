# 1. Understanding: book a room

Source: written brief, 2026-12-22 (proposed by Claude, approved by the designer). No client, no ticket, no data from
real users: everything about how people behave here is an assumption until phase 2.

## Context and goal
An office has shared meeting rooms. Finding a free one means walking around or opening the calendar on a computer.
An employee should be able to do it from the phone, often on the way to the meeting.

**Goal:** a free room that fits is booked without help and without a computer.

**Success metric:** from opening the prototype to a confirmed booking in 30 seconds or less, without a wrong turn.
[ASSUMPTION: the target comes from the brief, not from measurements.]

## User story
As an employee, I want to book a free meeting room from my phone, so that I don't have to look for one around the
building.

| # | Screen | Sub-story |
|---|---|---|
| 1 | Rooms | I want to see which rooms are free at my time and fit my group, so that I choose only from what works |
| 2 | Room detail | I want to see what the room has and when it is free, so that I'm sure before I book |
| 3 | Confirm booking | I want to name the meeting and check the time, so that others see why the room is taken |
| 4 | My bookings | I want to see my next bookings and cancel one, so that I don't block a room I don't need |

## Scope
**In:** one building with several floors; today and the following days; choosing a time, the number of people and
equipment; booking; seeing and cancelling own bookings.

**Out:** sign-in, inviting colleagues, repeated bookings, changing a booking (cancel and book again), calendar
connection, a floor map, checking in at the room, administration of rooms.

## Screens and requirements
**1. Rooms**
- Date, start time and length with a sensible default: today, the next full quarter hour, 30 minutes.
- Filters: number of people, equipment (screen, video call, whiteboard).
- Each room: name, floor, capacity, equipment, how long it is free from the chosen time.
- Rooms that are not free are not mixed among the free ones.

**2. Room detail**
- Name, floor, capacity, equipment and the free and taken times of the chosen day.
- The time can be changed here. One main action: book.

**3. Confirm booking**
- Room, date and time in one summary; the name of the meeting.
- After success: back out of the form with a confirmation, and the booking is in My bookings.

**4. My bookings**
- Upcoming bookings, the nearest first: room, floor, date, time, name.
- Cancelling asks first and cannot be undone, because someone else may take the room at once.

## Acceptance criteria
1. With the default time, a room can be booked from the first screen without changing any filter.
2. A room that is taken at the chosen time cannot be booked.
3. If someone takes the room before the booking is sent, the person learns it at once, keeps what they typed and gets
   other free rooms for the same time.
4. No room fits: the screen says why and offers a way on (another time, fewer filters).
5. A request that fails keeps everything entered and can be tried again. Pressing twice books once.
6. A cancelled booking disappears from the list and the room is free again.
7. Every list and form has loading, empty, error and worst-case states, each opened from the All states screen.

## Constraints and platform
- **Technical:** a prototype with made-up data in memory, no backend. Only components of `@vacuumlabs/mobile-ui`.
- **Legal:** the name of a meeting can be sensitive (e.g. an interview). Only its author sees it (answer 3).
- **Time:** none given.
- **iOS and Android:** same look; the back gesture, the pickers and the dialog are the system's. The form works with
  the keyboard open. No permissions are needed. Nothing is cut off with large system text.
- **Offline:** the prototype shows the error and lets the person try again; it does not save bookings for later.
- **Design rules:** the base's default set (`docs/design-rules/default.md`). Texts are in English, light by default.

## Assumptions
- [ASSUMPTION] Most bookings are for today and short, often made shortly before the meeting.
- [ASSUMPTION] People choose by time first, then size; equipment matters less often.
- [ASSUMPTION] About 5–15 rooms on 2–4 floors, so a list is enough and no search is needed.
- [ASSUMPTION] Bookings are in steps of 15 minutes, within office hours 8:00–18:00.
- [ASSUMPTION] Anyone may book any room, no approval is needed.

## Answers (approved by the designer, 2026-12-22)
1. The app opens on the list of free rooms. My bookings is a second tab or a button in the top bar: decided in phase 3.
2. The name of the meeting is optional. Without it the booking is called "Meeting".
3. Only the author sees the name. Others see "Taken".
4. One booking is at most 4 hours long and at most 14 days ahead.
5. A room that is free only for part of the chosen time is listed separately under the free ones ("Free until 10:30"),
   and the person can shorten the time.
