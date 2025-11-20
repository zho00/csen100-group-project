// data.ts
export interface Event {
    id: number;
    name: string;
    date: string;
  }
  
  export interface Club {
    id: number;
    name: string;
    events: Event[];
  }
  
  export interface Interest {
    id: number;
    name: string;
    clubs: Club[];
  }
  
  export const initialData: Interest[] = [
    {
      id: 1,
      name: "Music",
      clubs: [
        {
          id: 1,
          name: "Jazz Club",
          events: [{ id: 1, name: "Live Jazz Night", date: "2025-12-05" }],
        },
      ],
    },
    {
      id: 2,
      name: "Sports",
      clubs: [
        {
          id: 2,
          name: "Soccer Club",
          events: [{ id: 2, name: "Soccer Tournament", date: "2025-12-10" }],
        },
      ],
    },
  ];
  