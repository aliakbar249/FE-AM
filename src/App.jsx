import { RouterProvider } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';

// @project-files
import { router } from './router/index';
function App() {
  const { t, i18n } = useTranslation();
  const languages = [
    { code: 'en', Label: 'English' },
    { code: 'de', Label: 'German' },
  ];
  return (
    <>
      <Trans i18nKey='welcome'>
        Edit <code>src/App.js</code> and save to reload.
      </Trans>
      <div>
        <a className='App-link' href='https://reactjs.org' target='_blank' rel='noopener noreferrer'>
          {t('welcome')}
        </a>
      </div>
      {languages.map((l) => {
        return (
          <button key={l.code} onClick={() => i18n.changeLanguage(l.code)}>
            {l.Label}
          </button>
        );
      })}
      <RouterProvider router={router} />
    </>
  );  
}

export default App;
