import http from 'k6/http';
import { check, sleep } from 'k6';
import encoding from 'k6/encoding';

const credentials = encoding.b64encode('john:demo');

export const options = {
  stages: [
    { duration: '5s', target: 1 },
    { duration: '10s', target: 2 },
    { duration: '10s', target: 2 },
    { duration: '5s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<3000'],
  },
};

export default function () {
  const response = http.get(
    'https://parabank.parasoft.com/parabank/services_proxy/bank/customers/12212/accounts',
    {
      headers: {
        Accept: 'application/json',
        Authorization: `Basic ${credentials}`,
      },
    }
  );

  check(response, {
    'status is 200': (r) => r.status === 200,
    'response is not empty': (r) => r.body && r.body.length > 0,
  });

  sleep(1);
}