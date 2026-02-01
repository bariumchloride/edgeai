import { useState } from 'react'
import { Highlight, themes } from 'prism-react-renderer'
import './CodeBlock.css'

const CodeBlock = ({ code, language = 'c', title }) => {
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="code-block-wrapper">
            <div className="code-block-header">
                <span className="code-block-lang">{title || language}</span>
                <button className="copy-btn" onClick={handleCopy}>
                    {copied ? '✓ Copied!' : '📋 Copy'}
                </button>
            </div>
            <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
                {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre className="code-block" style={style}>
                        <code>
                            {tokens.map((line, i) => (
                                <div key={i} {...getLineProps({ line })}>
                                    <span className="line-number">{i + 1}</span>
                                    {line.map((token, key) => (
                                        <span key={key} {...getTokenProps({ token })} />
                                    ))}
                                </div>
                            ))}
                        </code>
                    </pre>
                )}
            </Highlight>
        </div>
    )
}

export default CodeBlock
