# Day 6 Learning Notes

**Date:** February 16, 2026  
**Student:** Sreejith Sreekumar  
**Topic:** Lists and Component Reuse

## What I Learned

### 1. Rendering Lists with map()

The map() function transforms an array into JSX elements.

**Syntax:**
```jsx
{jobs.map(job => (
  <JobCard key={job.id} job={job} />
))}
```

**What happens:**
- Takes each job from jobs array
- Creates a JobCard component for each
- Returns array of JSX elements
- React renders them all

### 2. The Key Prop

**Why keys are important:**
- Helps React identify which items changed
- Improves performance
- Prevents bugs when list updates

**Rules for keys:**
- Must be unique among siblings
- Should be stable (not change between renders)
- Usually use ID from data

**Example:**
```jsx
<JobCard key={job.id} job={job} />
```

**Common mistake:**
```jsx
// DON'T use index as key (if list can change)
jobs.map((job, index) => (
  <JobCard key={index} job={job} />  // ❌ Bad
))
```

### 3. Data-Driven UI

UI automatically updates when data changes.

**Flow:**
1. Data in jobsData.js
2. Passed as prop to JobList
3. JobList maps over data
4. Creates JobCard for each item
5. If data changes → UI updates automatically

### 4. Component Composition

Building complex UI from simple components.

**Structure:**
```
App
├── Navbar
├── JobList
│   └── JobCard (repeated for each job)
│       ├── Job title
│       ├── Company
│       ├── Details
│       └── Apply button
└── Footer
```

**Benefits:**
- Reusable components
- Easy to maintain
- Clear structure
- Each component has one job

### 5. Props Flow

Data flows down from parent to child.

```
App (has jobsData)
  ↓ pass jobs prop
JobList (receives jobs)
  ↓ pass job prop (each item)
JobCard (receives single job)
  ↓ displays job info
```

## Components I Created

### 1. JobCard.jsx
- Displays single job
- Receives job data via props
- Has Apply button with onClick
- Reusable for any job

### 2. JobList.jsx
- Container for all jobs
- Uses map() to render JobCards
- Shows job count
- Passes data to JobCards

### 3. Navbar.jsx
- Top navigation
- Logo and links
- Reusable across pages

## Code Breakdown

### jobsData.js
```jsx
const jobsData = [
  { id: 1, title: "...", company: "...", ... },
  { id: 2, title: "...", company: "...", ... },
  // ...
];
```
- Array of job objects
- Each has unique id
- Contains all job information

### JobList Component
```jsx
function JobList({ jobs }) {
  return (
    <div>
      {jobs.map(job => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
```

**Breakdown:**
- `{ jobs }` - Destructure props
- `jobs.map()` - Loop through each job
- `key={job.id}` - Unique key for React
- `job={job}` - Pass job data as prop

### JobCard Component
```jsx
function JobCard({ job }) {
  return (
    <div>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      // ... more fields
    </div>
  );
}
```

**Breakdown:**
- `{ job }` - Destructure props
- `job.title`, `job.company` - Access job properties
- Displays all job information

## Key Takeaways

1. **map() is the way to render lists in React**
2. **Always use key prop when mapping**
3. **Keys should be unique and stable**
4. **Break UI into small, reusable components**
5. **Data flows down through props**
6. **Components can be composed together**

## Common Mistakes to Avoid

❌ Forgetting key prop
❌ Using index as key (when list changes)
❌ Not destructuring props cleanly
❌ Making components too big
❌ Hardcoding data in components

## What I Built

- Job portal with 8 Kerala-based jobs
- Dynamic job listing using map()
- Reusable JobCard component
- Clean component structure
- Responsive design

## Next Steps

- Learn filtering lists
- Learn sorting lists
- Add search functionality
- Learn conditional list rendering

---

**Internship Progress:** Day 6/70 Complete ✓
