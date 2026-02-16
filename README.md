# Job Portal - Day 6

Lists and Component Reuse Practice

**Name:** Sreejith Sreekumar  
**Date:** February 2026  
**Topic:** Rendering Lists with map() and Key Props

## What I Learned Today

- Using .map() to render lists
- Importance of key prop
- Data-driven UI
- Component composition
- Splitting components properly

## Project

Built a **Job Listing System** with:
- JobCard component (displays single job)
- JobList component (displays all jobs)
- Job data in JSON array
- Dynamic rendering using map()

## Job Fields

Each job has:
- Title
- Company name
- Experience required
- Salary
- Location
- Apply button

## How to Run

```bash
npm install
npm run dev
```

## Key Concepts

### Rendering Lists
```jsx
jobs.map(job => (
  <JobCard key={job.id} job={job} />
))
```

### Key Prop
- Must be unique
- Helps React identify which items changed
- Usually use id from data

### Component Composition
- JobCard = Single job display
- JobList = Container for all JobCards
- Data flows through props

## Notes

- Always use key when mapping
- Keys should be stable and unique
- Components should be reusable
- Data-driven means UI updates automatically when data changes
