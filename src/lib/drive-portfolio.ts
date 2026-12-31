export interface DriveWorkItem {
  id: string;
  title: string;
  category: DriveCategory;
  videoUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  driveUrl: string;
}

export const DRIVE_CATEGORIES = [
  "Collab & Marketing",
  "Events",
  "Outfit",
  "Car Reels",
  "Celebrities",
  "Real Estate",
  "Home",
] as const;

export type DriveCategory = (typeof DRIVE_CATEGORIES)[number];

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1FK4XLNnodC4U56R37Tl-SlcR5Tf8Yoxm?usp=sharing";

export const driveWorkItems: DriveWorkItem[] = [
  {
    "id": "1BGJSY9i5rhinBg7DCVeyPckAr2UJAA4M",
    "title": "Car Reel 01",
    "category": "Car Reels",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1BGJSY9i5rhinBg7DCVeyPckAr2UJAA4M&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1BGJSY9i5rhinBg7DCVeyPckAr2UJAA4M/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1BGJSY9i5rhinBg7DCVeyPckAr2UJAA4M&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1BGJSY9i5rhinBg7DCVeyPckAr2UJAA4M/view"
  },
  {
    "id": "1tqDK-tjQxI4MPpSyc9_NF3SypXuSOz29",
    "title": "Car Reel 02",
    "category": "Car Reels",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1tqDK-tjQxI4MPpSyc9_NF3SypXuSOz29&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1tqDK-tjQxI4MPpSyc9_NF3SypXuSOz29/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1tqDK-tjQxI4MPpSyc9_NF3SypXuSOz29&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1tqDK-tjQxI4MPpSyc9_NF3SypXuSOz29/view"
  },
  {
    "id": "1mVYBQFy0oYXRJcoX0T-j9IogfrQlqPAg",
    "title": "Kia Car Reel 03",
    "category": "Car Reels",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1mVYBQFy0oYXRJcoX0T-j9IogfrQlqPAg&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1mVYBQFy0oYXRJcoX0T-j9IogfrQlqPAg/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1mVYBQFy0oYXRJcoX0T-j9IogfrQlqPAg&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1mVYBQFy0oYXRJcoX0T-j9IogfrQlqPAg/view"
  },
  {
    "id": "1eKcX2qgnMzC_AZM8I6gIkxAJIiLcbfAU",
    "title": "Agru Che Yar Celebrity",
    "category": "Celebrities",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1eKcX2qgnMzC_AZM8I6gIkxAJIiLcbfAU&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1eKcX2qgnMzC_AZM8I6gIkxAJIiLcbfAU/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1eKcX2qgnMzC_AZM8I6gIkxAJIiLcbfAU&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1eKcX2qgnMzC_AZM8I6gIkxAJIiLcbfAU/view"
  },
  {
    "id": "1UyW1s3pTU2Cp3xahqcKkQXyNO3Pk2rH_",
    "title": "Celebrities Reel 01",
    "category": "Celebrities",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1UyW1s3pTU2Cp3xahqcKkQXyNO3Pk2rH_&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1UyW1s3pTU2Cp3xahqcKkQXyNO3Pk2rH_/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1UyW1s3pTU2Cp3xahqcKkQXyNO3Pk2rH_&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1UyW1s3pTU2Cp3xahqcKkQXyNO3Pk2rH_/view"
  },
  {
    "id": "1y3Hy9rE9la_e75w5N8iGFLEK1pmSU4S1",
    "title": "Ranga Celebrities",
    "category": "Celebrities",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1y3Hy9rE9la_e75w5N8iGFLEK1pmSU4S1&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1y3Hy9rE9la_e75w5N8iGFLEK1pmSU4S1/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1y3Hy9rE9la_e75w5N8iGFLEK1pmSU4S1&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1y3Hy9rE9la_e75w5N8iGFLEK1pmSU4S1/view"
  },
  {
    "id": "10-h3ceNKigXXjxlWK3FujSxn9GqAKoNu",
    "title": "Cosmoguru Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=10-h3ceNKigXXjxlWK3FujSxn9GqAKoNu&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/10-h3ceNKigXXjxlWK3FujSxn9GqAKoNu/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=10-h3ceNKigXXjxlWK3FujSxn9GqAKoNu&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/10-h3ceNKigXXjxlWK3FujSxn9GqAKoNu/view"
  },
  {
    "id": "1pMtoCuSAdZ81-U0vnurnJiBMf1-N3eVW",
    "title": "Dakshin Bhojnam Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1pMtoCuSAdZ81-U0vnurnJiBMf1-N3eVW&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1pMtoCuSAdZ81-U0vnurnJiBMf1-N3eVW/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1pMtoCuSAdZ81-U0vnurnJiBMf1-N3eVW&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1pMtoCuSAdZ81-U0vnurnJiBMf1-N3eVW/view"
  },
  {
    "id": "1rVfDLXxB1INKCs9VZxEZJHKNAOAYZqGE",
    "title": "Luggage Depot Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1rVfDLXxB1INKCs9VZxEZJHKNAOAYZqGE&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1rVfDLXxB1INKCs9VZxEZJHKNAOAYZqGE/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1rVfDLXxB1INKCs9VZxEZJHKNAOAYZqGE&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1rVfDLXxB1INKCs9VZxEZJHKNAOAYZqGE/view"
  },
  {
    "id": "1rVq2jfimqP3PuJrd8fy5ZNNvbcILD0cl",
    "title": "Marketing Reel 01",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1rVq2jfimqP3PuJrd8fy5ZNNvbcILD0cl&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1rVq2jfimqP3PuJrd8fy5ZNNvbcILD0cl/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1rVq2jfimqP3PuJrd8fy5ZNNvbcILD0cl&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1rVq2jfimqP3PuJrd8fy5ZNNvbcILD0cl/view"
  },
  {
    "id": "1URwYOagXxY_hm2KuZk2TEJtIrNWev5f1",
    "title": "Marketing Reel 02",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1URwYOagXxY_hm2KuZk2TEJtIrNWev5f1&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1URwYOagXxY_hm2KuZk2TEJtIrNWev5f1/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1URwYOagXxY_hm2KuZk2TEJtIrNWev5f1&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1URwYOagXxY_hm2KuZk2TEJtIrNWev5f1/view"
  },
  {
    "id": "18icCkZWYKMf1adjPQO1HXr3cjW4nlaSh",
    "title": "Marketing Reel 03",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=18icCkZWYKMf1adjPQO1HXr3cjW4nlaSh&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/18icCkZWYKMf1adjPQO1HXr3cjW4nlaSh/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=18icCkZWYKMf1adjPQO1HXr3cjW4nlaSh&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/18icCkZWYKMf1adjPQO1HXr3cjW4nlaSh/view"
  },
  {
    "id": "19pAgvia5vBG4l7-M7gR5yNsGh8yIfh9Q",
    "title": "Marketing Reel 04",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=19pAgvia5vBG4l7-M7gR5yNsGh8yIfh9Q&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/19pAgvia5vBG4l7-M7gR5yNsGh8yIfh9Q/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=19pAgvia5vBG4l7-M7gR5yNsGh8yIfh9Q&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/19pAgvia5vBG4l7-M7gR5yNsGh8yIfh9Q/view"
  },
  {
    "id": "1M-9j3AOh5mG8Vpmie-duOP9rRDZTcnAV",
    "title": "Marketing Reel 05",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1M-9j3AOh5mG8Vpmie-duOP9rRDZTcnAV&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1M-9j3AOh5mG8Vpmie-duOP9rRDZTcnAV/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1M-9j3AOh5mG8Vpmie-duOP9rRDZTcnAV&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1M-9j3AOh5mG8Vpmie-duOP9rRDZTcnAV/view"
  },
  {
    "id": "1ctbwNU2j8wHGLrriyTtX6dFZcuf8YsW0",
    "title": "Marketing Reel 06",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1ctbwNU2j8wHGLrriyTtX6dFZcuf8YsW0&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1ctbwNU2j8wHGLrriyTtX6dFZcuf8YsW0/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1ctbwNU2j8wHGLrriyTtX6dFZcuf8YsW0&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1ctbwNU2j8wHGLrriyTtX6dFZcuf8YsW0/view"
  },
  {
    "id": "1W33dqssAxQEFYcDtq8ITw-mhLjrouCEJ",
    "title": "Marketing Reel 07",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1W33dqssAxQEFYcDtq8ITw-mhLjrouCEJ&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1W33dqssAxQEFYcDtq8ITw-mhLjrouCEJ/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1W33dqssAxQEFYcDtq8ITw-mhLjrouCEJ&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1W33dqssAxQEFYcDtq8ITw-mhLjrouCEJ/view"
  },
  {
    "id": "1iOSBTBaVIBG-goBX_kLIE05mVLpeVk6O",
    "title": "Marketing Reel 08",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1iOSBTBaVIBG-goBX_kLIE05mVLpeVk6O&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1iOSBTBaVIBG-goBX_kLIE05mVLpeVk6O/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1iOSBTBaVIBG-goBX_kLIE05mVLpeVk6O&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1iOSBTBaVIBG-goBX_kLIE05mVLpeVk6O/view"
  },
  {
    "id": "11rUeTxU1uGiAaujVF1hEz7FMEPgzmudS",
    "title": "Muskan Zestigo Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=11rUeTxU1uGiAaujVF1hEz7FMEPgzmudS&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/11rUeTxU1uGiAaujVF1hEz7FMEPgzmudS/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=11rUeTxU1uGiAaujVF1hEz7FMEPgzmudS&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/11rUeTxU1uGiAaujVF1hEz7FMEPgzmudS/view"
  },
  {
    "id": "1FAfFLjJsrVHEHJNwqR8i1FxNHj5KaTKo",
    "title": "Realme Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1FAfFLjJsrVHEHJNwqR8i1FxNHj5KaTKo&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1FAfFLjJsrVHEHJNwqR8i1FxNHj5KaTKo/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1FAfFLjJsrVHEHJNwqR8i1FxNHj5KaTKo&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1FAfFLjJsrVHEHJNwqR8i1FxNHj5KaTKo/view"
  },
  {
    "id": "1MLOyu63BLq5APtes-VzROOS7YYzB_3F6",
    "title": "Serious Jewels Marketing Reel 10",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1MLOyu63BLq5APtes-VzROOS7YYzB_3F6&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1MLOyu63BLq5APtes-VzROOS7YYzB_3F6/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1MLOyu63BLq5APtes-VzROOS7YYzB_3F6&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1MLOyu63BLq5APtes-VzROOS7YYzB_3F6/view"
  },
  {
    "id": "1jHGVUimJo97nh6Qar0gsxIptONISNmnR",
    "title": "The Luggage Hub Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1jHGVUimJo97nh6Qar0gsxIptONISNmnR&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1jHGVUimJo97nh6Qar0gsxIptONISNmnR/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1jHGVUimJo97nh6Qar0gsxIptONISNmnR&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1jHGVUimJo97nh6Qar0gsxIptONISNmnR/view"
  },
  {
    "id": "1oEaWcktTzIceRSZ0985_UjNqm4s4qKFK",
    "title": "Umiya Mobile Marketing Reel",
    "category": "Collab & Marketing",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1oEaWcktTzIceRSZ0985_UjNqm4s4qKFK&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1oEaWcktTzIceRSZ0985_UjNqm4s4qKFK/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1oEaWcktTzIceRSZ0985_UjNqm4s4qKFK&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1oEaWcktTzIceRSZ0985_UjNqm4s4qKFK/view"
  },
  {
    "id": "1_d9bPJl0tKgQDb7-nk2ZkyEUFfOO5b2P",
    "title": "Commonwealth Event Reel",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1_d9bPJl0tKgQDb7-nk2ZkyEUFfOO5b2P&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1_d9bPJl0tKgQDb7-nk2ZkyEUFfOO5b2P/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1_d9bPJl0tKgQDb7-nk2ZkyEUFfOO5b2P&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1_d9bPJl0tKgQDb7-nk2ZkyEUFfOO5b2P/view"
  },
  {
    "id": "1HQPlxVVfRdKU4nN9I0ArtH45OvUGQ8Xp",
    "title": "DSA Event Reel",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1HQPlxVVfRdKU4nN9I0ArtH45OvUGQ8Xp&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1HQPlxVVfRdKU4nN9I0ArtH45OvUGQ8Xp/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1HQPlxVVfRdKU4nN9I0ArtH45OvUGQ8Xp&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1HQPlxVVfRdKU4nN9I0ArtH45OvUGQ8Xp/view"
  },
  {
    "id": "1vq-ifEWXjAkvmlJu8HKeDT0grsrgCcYl",
    "title": "Event Reel 01",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1vq-ifEWXjAkvmlJu8HKeDT0grsrgCcYl&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1vq-ifEWXjAkvmlJu8HKeDT0grsrgCcYl/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1vq-ifEWXjAkvmlJu8HKeDT0grsrgCcYl&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1vq-ifEWXjAkvmlJu8HKeDT0grsrgCcYl/view"
  },
  {
    "id": "1QRL-yFShKi4mxF7lEkeNRoBs5Vmc53Jw",
    "title": "Event Reel 02",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1QRL-yFShKi4mxF7lEkeNRoBs5Vmc53Jw&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1QRL-yFShKi4mxF7lEkeNRoBs5Vmc53Jw/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1QRL-yFShKi4mxF7lEkeNRoBs5Vmc53Jw&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1QRL-yFShKi4mxF7lEkeNRoBs5Vmc53Jw/view"
  },
  {
    "id": "1QIpLpGr-dppFnI6oUJC6icK74K8c9X9d",
    "title": "Event Reel 03",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1QIpLpGr-dppFnI6oUJC6icK74K8c9X9d&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1QIpLpGr-dppFnI6oUJC6icK74K8c9X9d/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1QIpLpGr-dppFnI6oUJC6icK74K8c9X9d&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1QIpLpGr-dppFnI6oUJC6icK74K8c9X9d/view"
  },
  {
    "id": "13qnY7XRH3V4X4eS7u0MqM7tEDNVJECD4",
    "title": "Event Reel 04",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=13qnY7XRH3V4X4eS7u0MqM7tEDNVJECD4&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/13qnY7XRH3V4X4eS7u0MqM7tEDNVJECD4/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=13qnY7XRH3V4X4eS7u0MqM7tEDNVJECD4&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/13qnY7XRH3V4X4eS7u0MqM7tEDNVJECD4/view"
  },
  {
    "id": "1vWlzinodzyTmJReKfmnPfWCjKH4Etm9o",
    "title": "Event Reel 05",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1vWlzinodzyTmJReKfmnPfWCjKH4Etm9o&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1vWlzinodzyTmJReKfmnPfWCjKH4Etm9o/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1vWlzinodzyTmJReKfmnPfWCjKH4Etm9o&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1vWlzinodzyTmJReKfmnPfWCjKH4Etm9o/view"
  },
  {
    "id": "1WJBmZnXF37yZaQrh2WylxHgkZ4VpOqmM",
    "title": "Event Reel 06",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1WJBmZnXF37yZaQrh2WylxHgkZ4VpOqmM&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1WJBmZnXF37yZaQrh2WylxHgkZ4VpOqmM/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1WJBmZnXF37yZaQrh2WylxHgkZ4VpOqmM&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1WJBmZnXF37yZaQrh2WylxHgkZ4VpOqmM/view"
  },
  {
    "id": "1-vJEM9lognMMJRF5tsrBbVGHAjmgTBEh",
    "title": "Event Reel 07",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1-vJEM9lognMMJRF5tsrBbVGHAjmgTBEh&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1-vJEM9lognMMJRF5tsrBbVGHAjmgTBEh/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1-vJEM9lognMMJRF5tsrBbVGHAjmgTBEh&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1-vJEM9lognMMJRF5tsrBbVGHAjmgTBEh/view"
  },
  {
    "id": "1EDVayXFML851eiHWWQouQDCDXzhEmzHD",
    "title": "Event Reel 08",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1EDVayXFML851eiHWWQouQDCDXzhEmzHD&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1EDVayXFML851eiHWWQouQDCDXzhEmzHD/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1EDVayXFML851eiHWWQouQDCDXzhEmzHD&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1EDVayXFML851eiHWWQouQDCDXzhEmzHD/view"
  },
  {
    "id": "1fyeXOB4UHpctKt9qYaobtlrToUL0uOiv",
    "title": "Garba Event",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1fyeXOB4UHpctKt9qYaobtlrToUL0uOiv&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1fyeXOB4UHpctKt9qYaobtlrToUL0uOiv/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1fyeXOB4UHpctKt9qYaobtlrToUL0uOiv&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1fyeXOB4UHpctKt9qYaobtlrToUL0uOiv/view"
  },
  {
    "id": "1PyH2XIwOWnG3bDgMb73pm6NO4MUNGBcV",
    "title": "Gym Marketing Reel",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1PyH2XIwOWnG3bDgMb73pm6NO4MUNGBcV&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1PyH2XIwOWnG3bDgMb73pm6NO4MUNGBcV/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1PyH2XIwOWnG3bDgMb73pm6NO4MUNGBcV&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1PyH2XIwOWnG3bDgMb73pm6NO4MUNGBcV/view"
  },
  {
    "id": "1_Q8GoHmEiF76RW_jgojfRk9622yoTMXU",
    "title": "Vanita Ravat Event Reel",
    "category": "Events",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1_Q8GoHmEiF76RW_jgojfRk9622yoTMXU&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1_Q8GoHmEiF76RW_jgojfRk9622yoTMXU/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1_Q8GoHmEiF76RW_jgojfRk9622yoTMXU&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1_Q8GoHmEiF76RW_jgojfRk9622yoTMXU/view"
  },
  {
    "id": "1mAZFvW1wtjxR0SOSWcXLjEkVbmUjtkfv",
    "title": "Home Page Reel",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1mAZFvW1wtjxR0SOSWcXLjEkVbmUjtkfv&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1mAZFvW1wtjxR0SOSWcXLjEkVbmUjtkfv/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1mAZFvW1wtjxR0SOSWcXLjEkVbmUjtkfv&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1mAZFvW1wtjxR0SOSWcXLjEkVbmUjtkfv/view"
  },
  {
    "id": "1yfLpmVhwZ0uog3GFVeujDS432HfDwIox",
    "title": "Home Page Reel 01",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1yfLpmVhwZ0uog3GFVeujDS432HfDwIox&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1yfLpmVhwZ0uog3GFVeujDS432HfDwIox/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1yfLpmVhwZ0uog3GFVeujDS432HfDwIox&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1yfLpmVhwZ0uog3GFVeujDS432HfDwIox/view"
  },
  {
    "id": "1tTBV0VVLIrp8eMC7OCucfVXD2-c-TbZv",
    "title": "Home Page Reel 02",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1tTBV0VVLIrp8eMC7OCucfVXD2-c-TbZv&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1tTBV0VVLIrp8eMC7OCucfVXD2-c-TbZv/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1tTBV0VVLIrp8eMC7OCucfVXD2-c-TbZv&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1tTBV0VVLIrp8eMC7OCucfVXD2-c-TbZv/view"
  },
  {
    "id": "1omo8juA_tsLQvfhfRB2iDIfF25bCsCwZ",
    "title": "Home Page Reel 03",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1omo8juA_tsLQvfhfRB2iDIfF25bCsCwZ&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1omo8juA_tsLQvfhfRB2iDIfF25bCsCwZ/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1omo8juA_tsLQvfhfRB2iDIfF25bCsCwZ&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1omo8juA_tsLQvfhfRB2iDIfF25bCsCwZ/view"
  },
  {
    "id": "1P8q_h2sTfW_ewCV7zkhBjHI9NS0vCB5e",
    "title": "Home Page Reel 04",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1P8q_h2sTfW_ewCV7zkhBjHI9NS0vCB5e&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1P8q_h2sTfW_ewCV7zkhBjHI9NS0vCB5e/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1P8q_h2sTfW_ewCV7zkhBjHI9NS0vCB5e&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1P8q_h2sTfW_ewCV7zkhBjHI9NS0vCB5e/view"
  },
  {
    "id": "1rZZ-dwRTP3XA0w0lavao8bYwJDdGjX3j",
    "title": "Home Page Reel 05",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1rZZ-dwRTP3XA0w0lavao8bYwJDdGjX3j&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1rZZ-dwRTP3XA0w0lavao8bYwJDdGjX3j/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1rZZ-dwRTP3XA0w0lavao8bYwJDdGjX3j&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1rZZ-dwRTP3XA0w0lavao8bYwJDdGjX3j/view"
  },
  {
    "id": "1zc2UCcgiL0BHANKR54ss4FkawlIJBaRm",
    "title": "Home Page Reel 06",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1zc2UCcgiL0BHANKR54ss4FkawlIJBaRm&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1zc2UCcgiL0BHANKR54ss4FkawlIJBaRm/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1zc2UCcgiL0BHANKR54ss4FkawlIJBaRm&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1zc2UCcgiL0BHANKR54ss4FkawlIJBaRm/view"
  },
  {
    "id": "1bTo40I3wQ4kYArKsspzL82W0B7d9Ex_I",
    "title": "Home Page Reel 07",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1bTo40I3wQ4kYArKsspzL82W0B7d9Ex_I&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1bTo40I3wQ4kYArKsspzL82W0B7d9Ex_I/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1bTo40I3wQ4kYArKsspzL82W0B7d9Ex_I&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1bTo40I3wQ4kYArKsspzL82W0B7d9Ex_I/view"
  },
  {
    "id": "1Dgj4c3yAp_oM9UGWOGJD3iXrGbPSQa00",
    "title": "Home Page Reel 08",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1Dgj4c3yAp_oM9UGWOGJD3iXrGbPSQa00&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1Dgj4c3yAp_oM9UGWOGJD3iXrGbPSQa00/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1Dgj4c3yAp_oM9UGWOGJD3iXrGbPSQa00&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1Dgj4c3yAp_oM9UGWOGJD3iXrGbPSQa00/view"
  },
  {
    "id": "1s7hSJUVeQEoXetyqndnYn0av8YnTorPz",
    "title": "Realme Marketing Reel",
    "category": "Home",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1s7hSJUVeQEoXetyqndnYn0av8YnTorPz&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1s7hSJUVeQEoXetyqndnYn0av8YnTorPz/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1s7hSJUVeQEoXetyqndnYn0av8YnTorPz&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1s7hSJUVeQEoXetyqndnYn0av8YnTorPz/view"
  },
  {
    "id": "1PhSXrM1V889k5q41o_wd9utlrMWinSP-",
    "title": "Antara Exhibition Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1PhSXrM1V889k5q41o_wd9utlrMWinSP-&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1PhSXrM1V889k5q41o_wd9utlrMWinSP-/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1PhSXrM1V889k5q41o_wd9utlrMWinSP-&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1PhSXrM1V889k5q41o_wd9utlrMWinSP-/view"
  },
  {
    "id": "1z8xZEbkq_MliiRWQ6w248DwDfWRbJ27x",
    "title": "Kora Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1z8xZEbkq_MliiRWQ6w248DwDfWRbJ27x&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1z8xZEbkq_MliiRWQ6w248DwDfWRbJ27x/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1z8xZEbkq_MliiRWQ6w248DwDfWRbJ27x&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1z8xZEbkq_MliiRWQ6w248DwDfWRbJ27x/view"
  },
  {
    "id": "1q6oHQmBRLqVmlZ6tjqR9-rgToCNizT4A",
    "title": "Mavrix Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1q6oHQmBRLqVmlZ6tjqR9-rgToCNizT4A&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1q6oHQmBRLqVmlZ6tjqR9-rgToCNizT4A/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1q6oHQmBRLqVmlZ6tjqR9-rgToCNizT4A&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1q6oHQmBRLqVmlZ6tjqR9-rgToCNizT4A/view"
  },
  {
    "id": "17YP-fxStf6Ztg6vPblTEA4zwTYp4K4_R",
    "title": "Outfit Reel 01",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=17YP-fxStf6Ztg6vPblTEA4zwTYp4K4_R&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/17YP-fxStf6Ztg6vPblTEA4zwTYp4K4_R/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=17YP-fxStf6Ztg6vPblTEA4zwTYp4K4_R&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/17YP-fxStf6Ztg6vPblTEA4zwTYp4K4_R/view"
  },
  {
    "id": "14zKcVp1oFRKXuJFWi87XZTttSm0IouKT",
    "title": "Outfit Reel 02",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=14zKcVp1oFRKXuJFWi87XZTttSm0IouKT&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/14zKcVp1oFRKXuJFWi87XZTttSm0IouKT/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=14zKcVp1oFRKXuJFWi87XZTttSm0IouKT&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/14zKcVp1oFRKXuJFWi87XZTttSm0IouKT/view"
  },
  {
    "id": "1ZTicipE6_faLARk63BBQYV_IGiFUVJ19",
    "title": "Outfit Reel 03",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1ZTicipE6_faLARk63BBQYV_IGiFUVJ19&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1ZTicipE6_faLARk63BBQYV_IGiFUVJ19/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1ZTicipE6_faLARk63BBQYV_IGiFUVJ19&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1ZTicipE6_faLARk63BBQYV_IGiFUVJ19/view"
  },
  {
    "id": "17n9SADl9fuHy2pAhk662zHSulqZ5J1fw",
    "title": "Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=17n9SADl9fuHy2pAhk662zHSulqZ5J1fw&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/17n9SADl9fuHy2pAhk662zHSulqZ5J1fw/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=17n9SADl9fuHy2pAhk662zHSulqZ5J1fw&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/17n9SADl9fuHy2pAhk662zHSulqZ5J1fw/view"
  },
  {
    "id": "1EjTb9VwCfwim-H4Hn00GdNfC0MSgbSwD",
    "title": "Patola Marketing Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1EjTb9VwCfwim-H4Hn00GdNfC0MSgbSwD&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1EjTb9VwCfwim-H4Hn00GdNfC0MSgbSwD/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1EjTb9VwCfwim-H4Hn00GdNfC0MSgbSwD&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1EjTb9VwCfwim-H4Hn00GdNfC0MSgbSwD/view"
  },
  {
    "id": "1bK8WNg2Tr2zrJEeF3_9-4tN4uTaibUNQ",
    "title": "Patola Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1bK8WNg2Tr2zrJEeF3_9-4tN4uTaibUNQ&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1bK8WNg2Tr2zrJEeF3_9-4tN4uTaibUNQ/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1bK8WNg2Tr2zrJEeF3_9-4tN4uTaibUNQ&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1bK8WNg2Tr2zrJEeF3_9-4tN4uTaibUNQ/view"
  },
  {
    "id": "1GDKgs9KSC3E2SEcx2Xbck0Xn_EEQHdIB",
    "title": "Patolaa Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1GDKgs9KSC3E2SEcx2Xbck0Xn_EEQHdIB&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1GDKgs9KSC3E2SEcx2Xbck0Xn_EEQHdIB/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1GDKgs9KSC3E2SEcx2Xbck0Xn_EEQHdIB&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1GDKgs9KSC3E2SEcx2Xbck0Xn_EEQHdIB/view"
  },
  {
    "id": "1Y6LBpfr8s8wiS6aXanr7xhtj629maWQz",
    "title": "Sanskrutik Outfit Reel",
    "category": "Outfit",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1Y6LBpfr8s8wiS6aXanr7xhtj629maWQz&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1Y6LBpfr8s8wiS6aXanr7xhtj629maWQz/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1Y6LBpfr8s8wiS6aXanr7xhtj629maWQz&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1Y6LBpfr8s8wiS6aXanr7xhtj629maWQz/view"
  },
  {
    "id": "120T04F-AmLmUWuvTlqg5i3IQAWs5vRFG",
    "title": "Portfolio Showcase 1",
    "category": "Portfolio",
    "videoUrl": "https://drive.usercontent.google.com/download?id=120T04F-AmLmUWuvTlqg5i3IQAWs5vRFG&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/120T04F-AmLmUWuvTlqg5i3IQAWs5vRFG/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=120T04F-AmLmUWuvTlqg5i3IQAWs5vRFG&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/120T04F-AmLmUWuvTlqg5i3IQAWs5vRFG/view"
  },
  {
    "id": "1f5nxBy_9M8t0bAltAv7XmQzohIGl9s6c",
    "title": "Portfolio Showcase 2",
    "category": "Portfolio",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1f5nxBy_9M8t0bAltAv7XmQzohIGl9s6c&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1f5nxBy_9M8t0bAltAv7XmQzohIGl9s6c/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1f5nxBy_9M8t0bAltAv7XmQzohIGl9s6c&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1f5nxBy_9M8t0bAltAv7XmQzohIGl9s6c/view"
  },
  {
    "id": "1L5lcXc1WyDVL4xo88J8a_q7pEBViuaMv",
    "title": "Real Estate Reel 01",
    "category": "Real Estate",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1L5lcXc1WyDVL4xo88J8a_q7pEBViuaMv&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1L5lcXc1WyDVL4xo88J8a_q7pEBViuaMv/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1L5lcXc1WyDVL4xo88J8a_q7pEBViuaMv&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1L5lcXc1WyDVL4xo88J8a_q7pEBViuaMv/view"
  },
  {
    "id": "1BOMsDiw9wskmKEqL-m5o1_Szhkfiqmbl",
    "title": "Real Estate Reel 02",
    "category": "Real Estate",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1BOMsDiw9wskmKEqL-m5o1_Szhkfiqmbl&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1BOMsDiw9wskmKEqL-m5o1_Szhkfiqmbl/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1BOMsDiw9wskmKEqL-m5o1_Szhkfiqmbl&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1BOMsDiw9wskmKEqL-m5o1_Szhkfiqmbl/view"
  },
  {
    "id": "1KxmsF7XidLcc4OsXxI79OA5agUD5fLyi",
    "title": "Real Estate Reel 03",
    "category": "Real Estate",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1KxmsF7XidLcc4OsXxI79OA5agUD5fLyi&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1KxmsF7XidLcc4OsXxI79OA5agUD5fLyi/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1KxmsF7XidLcc4OsXxI79OA5agUD5fLyi&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1KxmsF7XidLcc4OsXxI79OA5agUD5fLyi/view"
  },
  {
    "id": "1QOrBBtr7mFPSbIec6RE2pY19DlJdBpFJ",
    "title": "Real Estate Reel 04",
    "category": "Real Estate",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1QOrBBtr7mFPSbIec6RE2pY19DlJdBpFJ&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1QOrBBtr7mFPSbIec6RE2pY19DlJdBpFJ/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1QOrBBtr7mFPSbIec6RE2pY19DlJdBpFJ&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1QOrBBtr7mFPSbIec6RE2pY19DlJdBpFJ/view"
  },
  {
    "id": "1EmuPz0MzhMVh2XEdzQcp71g15KaKAVve",
    "title": "Real Estate Reel 05",
    "category": "Real Estate",
    "videoUrl": "https://drive.usercontent.google.com/download?id=1EmuPz0MzhMVh2XEdzQcp71g15KaKAVve&export=download&confirm=t",
    "embedUrl": "https://drive.google.com/file/d/1EmuPz0MzhMVh2XEdzQcp71g15KaKAVve/preview",
    "thumbnailUrl": "https://drive.google.com/thumbnail?id=1EmuPz0MzhMVh2XEdzQcp71g15KaKAVve&sz=w640",
    "driveUrl": "https://drive.google.com/file/d/1EmuPz0MzhMVh2XEdzQcp71g15KaKAVve/view"
  }
];
