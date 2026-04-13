import Redis from 'ioredis';
const redis = new Redis();

//string

await redis.set("age", "viraj");
await redis.expire("age", 10);
console.log(await redis.get("age"));

// hasing

  await redis.hset("user-hash", {
    name: "viraj",
    age: 22,
    city: "pune",
    "issubscribed?": false
  });

  const sub = await redis.hget("user-hash", "issubscribed?");
  console.log(sub);

  //list

  const numbers = [1, 3, 5, 7, 9];
  await redis.rpush("user-1", numbers);
  //add from left side
  console.log(await redis.lrange("user-1", 0, -1));

  //set 

   await redis.sadd("user-set","yes");
//    console.log("user-set");

   const elementCount = await redis.sismember("user-set", "yes");
   console.log(elementCount);

   //sorted set

    const scores = [
    { name: "Bob", score: 80 },
    { name: "Jeff", score: 59.5 },
    { name: "Tom", score: 100 },
    { name: "Alex", score: 99.5 },
  ];

  await redis.zadd(
    "user-zset",
    ...scores.map(({ name, score }) => [score, name])
  );

    console.log(await redis.zrange("user-zset", 0, -1)); // [ 'Alex', 'Tom' ]

   
   

