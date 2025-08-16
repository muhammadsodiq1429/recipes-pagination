/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { api } from "../api";

interface IParams {
  limit: number;
  skip: number;
  select?: string;
}

export const useFetch = <T>(endpoint: string, params?: IParams) => {
  const [data, setData] = useState<null | T>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<null | string>(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(endpoint, { params })
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [endpoint, JSON.stringify(params)]);

  return { data, error, loading };
};
