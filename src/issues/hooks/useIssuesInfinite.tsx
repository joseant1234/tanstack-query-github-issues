import { useInfiniteQuery } from '@tanstack/react-query';
import { State } from '../interfaces';
import { getIssues } from '../actions';

interface Props {
  state: State;
  selectedLabels: string[];
}

export const useIssuesInfinite = ({ state, selectedLabels }: Props) => {

  // tanstack query guarda los items (el estado) de acuerdo a la queryKey, de tal forma que si se cambia de open a closed y luego de closed a open se mostrará los items de ya cargados de open paginados
  const issuesQuery = useInfiniteQuery({
    queryKey: ['issues', 'infinite' ,{ state, selectedLabels }],
    queryFn: ({ pageParam, queryKey}) => {
      const [,,args] = queryKey;
      const { state, selectedLabels } = args as Props;

      return getIssues(state, selectedLabels, pageParam);
    },
    staleTime: 1000 * 60,
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) => lastPage.length > 0 ? pages.length + 1 : undefined,
    // [ [issue1, issue2], [issue3, issue4], [issue5, issue6] ] => [ [ItemsPage1], [ItemsPage2], [ItemsPage3] ]
  });

  // const resetPage = () => setPage( 1 );

  return {
    issuesQuery,
  };
};
