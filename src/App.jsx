import { DirectorProvider } from './director/DirectorContext'
import { useDirector } from './director/useDirector'
import SceneCanvas from './components/world/SceneCanvas'
import SlateTransition from './components/overlay/SlateTransition'
import LoadingScreen from './components/overlay/LoadingScreen'
import SceneLabel from './components/overlay/SceneLabel'
import ProgressBar from './components/overlay/ProgressBar'
import PlaybackControls from './components/overlay/PlaybackControls'

import Intro3D from './scenes/intro/Intro3D'
import Intro2D from './scenes/intro/Intro2D'
import Student3D from './scenes/student/Student3D'
import Student2D from './scenes/student/Student2D'
import Graduation3D from './scenes/graduation/Graduation3D'
import Graduation2D from './scenes/graduation/Graduation2D'
import Career3D from './scenes/career/Career3D'
import Career2D from './scenes/career/Career2D'
import Projects3D from './scenes/projects/Projects3D'
import Projects2D from './scenes/projects/Projects2D'
import Achievements3D from './scenes/achievements/Achievements3D'
import Achievements2D from './scenes/achievements/Achievements2D'
import MBA3D from './scenes/mba/MBA3D'
import MBA2D from './scenes/mba/MBA2D'
import Skills3D from './scenes/skills/Skills3D'
import Skills2D from './scenes/skills/Skills2D'
import Goals3D from './scenes/goals/Goals3D'
import Goals2D from './scenes/goals/Goals2D'
import Finale3D from './scenes/finale/Finale3D'
import Finale2D from './scenes/finale/Finale2D'

const SCENE_MAP = {
  intro: { Three: Intro3D, Overlay: Intro2D },
  student: { Three: Student3D, Overlay: Student2D },
  graduation: { Three: Graduation3D, Overlay: Graduation2D },
  career: { Three: Career3D, Overlay: Career2D },
  projects: { Three: Projects3D, Overlay: Projects2D },
  achievements: { Three: Achievements3D, Overlay: Achievements2D },
  mba: { Three: MBA3D, Overlay: MBA2D },
  skills: { Three: Skills3D, Overlay: Skills2D },
  goals: { Three: Goals3D, Overlay: Goals2D },
  finale: { Three: Finale3D, Overlay: Finale2D },
}

function FilmStage() {
  const { scene, sceneProgress } = useDirector()
  if (!scene) return null
  const { Three, Overlay } = SCENE_MAP[scene.id]

  return (
    <>
      <SceneCanvas>
        <Three progress={sceneProgress} />
      </SceneCanvas>
      <div className="fixed inset-0 z-10 pointer-events-none">
        <Overlay progress={sceneProgress} />
      </div>
    </>
  )
}

function Chrome() {
  const { hasStarted } = useDirector()
  return (
    <>
      <div className="letterbox-top" />
      <div className="letterbox-bottom" />
      <div className="film-grain" />
      <SlateTransition />
      <LoadingScreen />
      {hasStarted ? (
        <>
          <SceneLabel />
          <div className="fixed bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-void via-void/80 to-transparent pt-8">
            <ProgressBar />
            <PlaybackControls />
          </div>
        </>
      ) : null}
    </>
  )
}

export default function App() {
  return (
    <DirectorProvider>
      <div className="fixed inset-0 overflow-hidden bg-void">
        <FilmStage />
        <Chrome />
      </div>
    </DirectorProvider>
  )
}
