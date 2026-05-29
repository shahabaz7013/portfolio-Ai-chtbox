import { getVectorStore } from './apps/api/src/lib/rag.js';

async function test() {
  try {
    console.log('Testing getVectorStore...');
    const store = await getVectorStore();
    console.log('Store initialized');
    const results = await store.similaritySearch('hello', 3);
    console.log('Search successful:', results);
  } catch (err) {
    console.error('Error:', err);
  }
}

test();
