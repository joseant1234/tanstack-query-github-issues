import { useState } from "react";
import { IssueList } from "../components/IssueList";
import { LabelPicker } from "../components/LabelPicker";
import { LoadingSpinner } from "../../shared";
import { State } from "../interfaces";
import { useIssues } from "../hooks";

export const ListView = () => {
  const [state, setState] = useState<State>(State.All);
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  const {
    issuesQuery,
    page,
    nextPage,
    previousPage,
    resetPage,
  } = useIssues({
    state: state,
    selectedLabels: selectedLabels,
  });

  const issues = issuesQuery.data ?? [];

  const onStateChange = (newState: State) => {
    setState(newState);
    resetPage();
  }

  const onLabelSelected = (label: string) => {
    if (selectedLabels.includes(label)) {
      setSelectedLabels(selectedLabels.filter((l) => l !== label));
    } else {
      setSelectedLabels([...selectedLabels, label]);
    }
    resetPage();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 mt-5">
      <div className="col-span-1 sm:col-span-2">
        {issuesQuery.isLoading ? (
          <LoadingSpinner />
        ) : (
          <>
            <IssueList issues={issues} onStateChange={onStateChange} state={state} />
            <div className="flex justify-between items-center">
              <button
                onClick={ previousPage }
                className="p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-all">
                Anteriores
              </button>

              <span>{ page }</span>

              <button
                onClick={ nextPage }
                className="p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-all">
                Siguientes
              </button>
            </div>
          </>
        )}
      </div>

      <div className="col-span-1 px-2">
        <LabelPicker
          onLabelSelected={onLabelSelected}
          selectedLabels={selectedLabels}
        />
      </div>
    </div>
  );
};
