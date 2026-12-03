const api_url = "http://192.168.3.20:3000/api/flowers";

const getFlowers = async () => {
  const response = await fetch(api_url);

  return response.json();
};

const createFlowers = async (flower) => {
  const response = await fetch(api_url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(flower),
  });

  return response.json();
};

const deleteFlowers = async (id) => {
  const response = await fetch(api_url + "/" + id, {
    method: "delete",
  });

  return response.json();
};

export { getFlowers, createFlowers, deleteFlowers };
