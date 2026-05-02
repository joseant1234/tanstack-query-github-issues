import { useQuery } from '@tanstack/react-query';
import { getIssues } from '../actions';
import { State } from '../interfaces';
import { useEffect, useState } from 'react';

interface Props {
  state: State;
  selectedLabels: string[];
}

export const useIssues = ({ state, selectedLabels }: Props) => {
  const [page, setPage] = useState(1);

  // cada vez que page cambie, tankstack query va a disparar la peticion con los argumentos respectivos (si es necesario)
  const issuesQuery = useQuery({
    queryKey: ['issues', { state, selectedLabels, page }],
    queryFn: () => getIssues(state, selectedLabels, page),
    staleTime: 1000 * 60,
  });

  const resetPage = () => setPage( 1 );

  const nextPage = () => {
    if ( issuesQuery.data?.length === 0 ) {
      return;
    }
    setPage( page + 1 );
  }

  const previousPage = () => {
    if ( page === 1 ) {
      return;
    }
    setPage( (prevPage) => prevPage - 1 );
  }

  return {
    issuesQuery,
    // Getters
    page,
    // Actions
    nextPage,
    previousPage,
    resetPage,
  };
};
