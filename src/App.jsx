import { Header, TextInput, ActionButtons, MemeResult } from './components'
import { useMemeGenerator } from './hooks/useMemeGenerator'
import './App.css'

function App() {
  const {
    finalImage,
    text,
    setText,
    loading,
    canvasRef,
    canvasSize,
    handleGenerate,
    handleUpload,
    handleDownload,
  } = useMemeGenerator()

  return (
    <main className="app">
      <div className="app__container">
        <Header />
        <TextInput value={text} onChange={setText} onSubmit={handleGenerate} />
        <ActionButtons
          onGenerate={handleGenerate}
          onUpload={handleUpload}
          loading={loading}
        />
        <canvas
          ref={canvasRef}
          width={canvasSize}
          height={canvasSize}
          style={{ display: 'none' }}
        />
        <MemeResult image={finalImage} onDownload={handleDownload} />
      </div>
      <footer className="app__footer">
        made with chaos
      </footer>
    </main>
  )
}

export default App
