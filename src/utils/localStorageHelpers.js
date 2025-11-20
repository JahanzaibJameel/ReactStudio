export const LS_KEY = 'myAppData_v1';

export function readStorage() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) {
      const initial = {
        users: [
          { id: '1', name: 'Admin', email: 'admin@example.com', password: 'Admin@123', role: 'admin' },
          { id: '2', name: 'Ali', email: 'ali@example.com', password: 'Ali@123', role: 'user' }
        ],
        posts: [
          { id: 'p1', title: 'Welcome to ReactBlog', content: 'This is a sample post to get you started. Edit or create new posts!', authorId: '2', createdAt: Date.now() }
        ],
        currentUser: null,
        theme: 'light'
      };
      localStorage.setItem(LS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('readStorage error', e);
    return { users: [], posts: [], currentUser: null, theme: 'light' };
  }
}

export function writeStorage(data) {
  localStorage.setItem(LS_KEY, JSON.stringify(data));
}
