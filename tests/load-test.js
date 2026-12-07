import http from 'k6/http';
import { sleep, check } from 'k6';
import { BASE_URL } from '../config/config.js';

export const options = {
  vus: 50,
  duration: '3m',
};

export default function () {
  let response = http.get(`${BASE_URL}/api/books`);

  check(response, {
    'Status code deve ser 200': (r) => r.status === 200,
  });

  sleep(1);
}