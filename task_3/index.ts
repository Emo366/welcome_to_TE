interface BallonI {
  id: number;
  isPublic: boolean;
}

/**
 * @description имитация fetch. возвращает количество шариков
 * @param {Number} id ID шарика по цвету
 * @returns {Number} количество шариков
 * @example const res = await fetchBallonAmount(202);
 */
async function fetchBallonAmount(id: BallonI["id"]): Promise<number> {
  const RANDOM_TIMEOUT: number = Math.ceil(Math.random() * 10000); // 1-9 секунд
  const RANDOM_AMOUNT: number = Math.ceil(Math.random() * id); // случайное число

  return new Promise((resolve) =>
    setTimeout(() => resolve(RANDOM_AMOUNT), RANDOM_TIMEOUT),
  );
}

// данные о шариках
const BALLONS: { [key: string]: BallonI } = {
  red: {
    id: 202,
    isPublic: true,
  },
  blue: {
    id: 356,
    isPublic: false,
  },
  yellow: {
    id: 451,
    isPublic: false,
  },
  black: {
    id: 35,
    isPublic: true,
  },
  green: {
    id: 191,
    isPublic: true,
  },
  white: {
    id: 911,
    isPublic: true,
  },
};

async function getTotalPublicBallonsAmount(): Promise<number> {
  const ballonsList = Object.values(BALLONS);

  const publicBallons = ballonsList.filter((ballon) => ballon.isPublic);

  const promises = publicBallons.map((ballon) => fetchBallonAmount(ballon.id));

  const amounts = await Promise.all(promises);
  const totalSum = amounts.reduce(
    (accumulator, currentAmount) => accumulator + currentAmount,
    0,
  );
  return totalSum;
}

getTotalPublicBallonsAmount()
  .then((total) => {
    console.log("Общее количество публичных шариков:", total);
  })
  .catch((error) => {
    console.error("Произошла ошибка при получении данных:", error);
  });
