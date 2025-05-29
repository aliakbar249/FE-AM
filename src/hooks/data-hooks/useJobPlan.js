import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchJobPlans, selectJobPlanData, selectJobPlanLoading } from 'features/jobPlan/jobPlanSlice';

const useJobPlans = () => {
  const dispatch = useDispatch();

  const data = useSelector(selectJobPlanData);
  const isPending = useSelector(selectJobPlanLoading);

  useEffect(() => {
    dispatch(fetchJobPlans());
  }, [dispatch]);

  return { data, isPending };
};

export default useJobPlans;
