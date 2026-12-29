import { useEffect, useState } from 'react'
import { ArrowLeft, Check, ImagePlus, RotateCcw, Upload, UserRound, X } from 'lucide-react'
import { Link } from 'react-router-dom'

function UploadProfilePicture() {
    const [photo, setPhoto] = useState(null)
    const [photoUrl, setPhotoUrl] = useState('')
    const [saved, setSaved] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!photo) {
            setPhotoUrl('')
            return undefined
        }
        const url = URL.createObjectURL(photo)
        setPhotoUrl(url)
        return () => URL.revokeObjectURL(url)
    }, [photo])

    function choosePhoto(event) {
        const file = event.target.files?.[0]
        if (!file) return
        if (file.size > 10 * 1024 * 1024) {
            setError('Choose an image smaller than 10 MB.')
            return
        }
        setError('')
        setSaved(false)
        setPhoto(file)
    }

    function dropPhoto(event) {
        event.preventDefault()
        const file = event.dataTransfer.files?.[0]
        if (file) choosePhoto({ target: { files: [file] } })
    }

    return (
        <div className="screen-page upload-photo-page">
            <Link to="/settings" className="back-link"><ArrowLeft size={15} /> Back to profile settings</Link>
            <div className="screen-heading"><div><span className="section-kicker">A FACE FOR YOUR READING CORNER</span><h1>Profile picture</h1><p>Add a picture so your reading friends can recognize you.</p></div></div>
            <div className="photo-upload-layout">
                <section className="photo-upload-main panel">
                    <div className="photo-upload-heading"><span className="photo-step-icon"><ImagePlus size={18} /></span><div><h2>Choose a picture</h2><p>Use a clear image that feels like you.</p></div></div>
                    <label className="photo-drop-zone" onDragOver={(event) => event.preventDefault()} onDrop={dropPhoto}>
                        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={choosePhoto} />
                        <span className="photo-drop-icon"><Upload size={19} /></span>
                        <strong>Drop an image here or <u>browse files</u></strong>
                        <small>JPG, PNG, or WEBP · Up to 10 MB</small>
                    </label>
                    {error && <div className="photo-error"><X size={14} /> {error}</div>}
                    {photo && <div className="selected-photo-row"><span className="selected-photo-icon"><ImagePlus size={15} /></span><span><strong>{photo.name}</strong><small>{(photo.size / 1024 / 1024).toFixed(1)} MB</small></span><button type="button" className="quiet-icon" aria-label="Remove image" onClick={() => { setPhoto(null); setSaved(false) }}><X size={15} /></button></div>}
                    <div className="photo-guidance"><span className="guidance-icon"><UserRound size={15} /></span><span><strong>A little crop note</strong><small>Your profile picture displays as a circle, so keep faces near the center. You can change this anytime.</small></span></div>
                    <div className="photo-actions"><Link className="button cancel-button" to="/settings">Cancel</Link><button className="button button-primary" type="button" disabled={!photo} onClick={() => setSaved(true)}><Check size={15} /> Save picture</button></div>
                    {saved && <div className="photo-success"><Check size={14} /> Your profile picture has been updated.</div>}
                </section>
                <aside className="photo-preview-panel"><span className="section-kicker">PROFILE PREVIEW</span><div className="photo-preview-frame">{photoUrl ? <img src={photoUrl} alt="Profile preview" /> : <div className="photo-placeholder"><span className="avatar photo-placeholder-avatar">AM</span><span>Alex Morgan</span></div>}</div><strong>Alex Morgan</strong><small>Book enthusiast</small><span className="photo-preview-caption">This is how you’ll appear in your reading circle.</span>{photo && <button className="reset-photo" type="button" onClick={() => { setPhoto(null); setSaved(false) }}><RotateCcw size={13} /> Choose a different picture</button>}</aside>
            </div>
        </div>
    )
}

export default UploadProfilePicture
